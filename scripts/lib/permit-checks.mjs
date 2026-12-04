/**
 * The permits on sittings still to come, and a person's answers about them --
 * the filesystem half of `continuances.mjs`.
 *
 * This used to be a run of terminal prompts at the end of `metadata:update`,
 * which had two faults: a person typed URLs and dates into a readline with no
 * way back from a slip (a record URL pasted where the date belonged was simply
 * thrown away), and an agenda can name a permit before the portal shows its
 * record, which the prompt could only refuse. So the questions are a section
 * of the dev-only `/attention` page now, answered by `answerPermit`, and
 * `update-continuances.mjs` only reports them and launches Claude Code on the
 * continuances already answered.
 *
 * Three kinds of answer, kept in two places:
 *
 *  - **a record id** goes in `src/lib/data/permits.json`, which the site reads
 *    to link the number;
 *  - **a location** (the property's page, where the record will appear) and
 *    **a continuance** go in `src/lib/data/permit-answers.json` -- committed,
 *    since both are a person's word and should outlive a fresh checkout, but
 *    read by no page of the site;
 *  - **"still stands"** goes in `.cache/permit-checks.json`, being good for
 *    the day only.
 */
// Plain JavaScript shared with the command-line scripts, which are not typed;
// the page draws from `src/routes/attention/types.ts` instead.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import { existsSync } from "node:fs"
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises"
import path from "node:path"
import { writeDataFile } from "./data-file.mjs"
import {
  itemKey,
  locationUrl,
  permitItems,
  recordId,
  recordUrl,
  sittingDate,
  stillToAsk,
  validate,
} from "./continuances.mjs"

const ROOT = path.join(import.meta.dirname, "..", "..")
const MEETINGS = path.join(ROOT, "src", "routes", "calendar", "meetings")
export const PERMITS_FILE = path.join(ROOT, "src", "lib", "data", "permits.json")
export const ANSWERS_FILE = path.join(ROOT, "src", "lib", "data", "permit-answers.json")
const CHECKED_FILE = path.join(ROOT, ".cache", "permit-checks.json")
/** Where a continuance document uploaded through the page is kept. */
export const UPLOADS = path.join(ROOT, ".cache", "continuances", "documents")

/**
 * Today in Haverhill, not in UTC -- `easternDate()` on the site side, copied
 * because a script cannot import the TypeScript. `toISOString()` names
 * tomorrow from eight in the evening here, which would drop a sitting on the
 * evening it is held.
 */
export const easternToday = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date())

const readJson = async (file, fallback) => {
  try {
    return JSON.parse(await readFile(file, "utf8"))
  } catch {
    return fallback
  }
}

export const loadPermits = () => readJson(PERMITS_FILE, {})

/** `{ locations: { number: url }, continuances: { itemKey: {...} } }` */
export async function loadAnswers() {
  const answers = await readJson(ANSWERS_FILE, {})
  return { locations: answers.locations ?? {}, continuances: answers.continuances ?? {} }
}

export const saveAnswers = (answers) => writeDataFile(ANSWERS_FILE, answers)

/** Every item page under a meeting, as `{ path, source }` for `permitItems`. */
export async function itemPages() {
  const pages = []
  for (const meeting of await readdir(MEETINGS, { withFileTypes: true })) {
    if (!meeting.isDirectory()) continue
    const dir = path.join(MEETINGS, meeting.name)
    for (const item of await readdir(dir, { withFileTypes: true })) {
      if (!item.isDirectory()) continue
      const file = path.join(dir, item.name, "+page.svelte")
      if (!existsSync(file)) continue
      pages.push({ path: path.relative(ROOT, file), source: await readFile(file, "utf8") })
    }
  }
  return pages
}

/**
 * Everything to ask about as of `today`: each permit's soonest sitting still
 * to come that nobody has answered for, with its record link where its id is
 * known and the location noted for it where it is not; and the continuances
 * already answered and not yet written up.
 */
export async function permitReport(today = easternToday()) {
  const [pages, permits, answers, checked] = await Promise.all([
    itemPages(),
    loadPermits(),
    loadAnswers(),
    readJson(CHECKED_FILE, {}),
  ])
  const items = stillToAsk(
    permitItems(pages),
    { continued: answers.continuances, checked },
    today,
  ).map((item) => ({
    key: itemKey(item),
    ...item,
    date: sittingDate(item.meeting),
    url: recordUrl(item.number, permits),
    location: answers.locations[item.number] ?? null,
  }))
  const continuances = Object.entries(answers.continuances)
    .filter(([, c]) => !c.written)
    .map(([key, c]) => ({ key, ...c }))
  return { items, continuances }
}

/**
 * The ways to answer a permit on a sitting, by `answer`:
 *
 *  - `link`: `url` is the record's page, which resolves the permit, or the
 *    property's location page, which is noted and leaves it unresolved;
 *  - `stands`: the record has been looked at and no continuance is filed;
 *  - `continued`: the hearing moves to `date`, with the document a person
 *    uploaded (`upload`, `{ name, bytes }`) or none;
 *  - `withdraw`: take back a continuance not yet written up.
 *
 * Returns a one-line account of what was written, for the page to show.
 *
 * @param {string} key
 * @param {string} answer
 * @param {{ url?: string, date?: string, upload?: { name: string, bytes: Uint8Array } | null }} [fields]
 * @returns {Promise<string>}
 */
export async function answerPermit(key, answer, { url = "", date = "", upload = null } = {}) {
  if (answer === "withdraw") {
    const answers = await loadAnswers()
    const entry = answers.continuances[key]
    if (!entry) throw new Error(`${key}: no continuance recorded`)
    if (entry.written) throw new Error(`${key}: already written up; undo it on the page itself`)
    delete answers.continuances[key]
    await saveAnswers(answers)
    return `withdrew the continuance of ${key}`
  }

  const { items } = await permitReport()
  const item = items.find((i) => i.key === key)
  if (!item) throw new Error(`${key}: not a permit on a sitting still to come`)

  if (answer === "link") {
    const id = recordId(url)
    if (id !== null) {
      const permits = await loadPermits()
      permits[item.number] = id
      await writeDataFile(PERMITS_FILE, permits)
      const answers = await loadAnswers()
      if (answers.locations[item.number]) {
        delete answers.locations[item.number]
        await saveAnswers(answers)
      }
      return `${item.number} is record ${id}`
    }
    const location = locationUrl(url)
    if (location === null)
      throw new Error(`not a record or location page on the portal: ${url || "(empty)"}`)
    const answers = await loadAnswers()
    answers.locations[item.number] = location
    await saveAnswers(answers)
    return `${item.number}: location noted; still waiting for its record`
  }

  if (answer === "stands") {
    const checked = await readJson(CHECKED_FILE, {})
    checked[key] = easternToday()
    await mkdir(path.dirname(CHECKED_FILE), { recursive: true })
    await writeFile(CHECKED_FILE, JSON.stringify(checked, null, 1) + "\n")
    return `${item.number} stands for ${item.date}; asked again tomorrow`
  }

  if (answer === "continued") {
    if (!item.url) throw new Error(`${item.number} has no record yet; nothing to read it off`)
    if (!date) throw new Error("give the date the hearing was continued to")
    // `validate` is the same judgement the terminal prompt made; the file is
    // checked by its having arrived rather than by a path on disk.
    const checked = validate({ item, date, file: upload ? "upload" : "", exists: true })
    if (!checked.ok) throw new Error(checked.reason)
    let file = null
    if (upload) {
      const ext = path.extname(upload.name) || ".pdf"
      file = path.relative(ROOT, path.join(UPLOADS, `${item.number}-${date}${ext}`))
      await mkdir(UPLOADS, { recursive: true })
      await writeFile(path.join(ROOT, file), upload.bytes)
    }
    const answers = await loadAnswers()
    answers.continuances[key] = {
      number: item.number,
      meeting: item.meeting,
      item: item.item,
      url: item.url,
      date,
      file,
      recorded: easternToday(),
    }
    await saveAnswers(answers)
    return `${item.number} continued to ${date}; run npm run continuances:update to write it up`
  }

  throw new Error(`no such answer "${answer}"`)
}

/** Mark a continuance written up, so it is neither launched nor asked about again. */
export async function markWritten(key) {
  const answers = await loadAnswers()
  if (!answers.continuances[key]) return
  answers.continuances[key].written = easternToday()
  await saveAnswers(answers)
}
