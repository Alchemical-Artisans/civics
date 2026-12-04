#!/usr/bin/env node
/**
 * Ask whether any permit on a sitting still to come has been continued, and
 * hand what comes back to Claude Code to write up.
 *
 *   npm run continuances:update                 list what to check, write up what is found
 *   npm run continuances:update -- --list       print the links and stop
 *   npm run continuances:update -- --as-of=2026-09-01   treat that day as today
 *   npm run continuances:update -- --prompt-only  write a prompt per find, launch nothing
 *
 * **This is the one step of a run that cannot be automated at all**, and the
 * reason is in `src/lib/permits.ts`: every read of the portal's data service
 * needs an `x-turnstile-proof` header minted by passing a Cloudflare
 * challenge, so a script cannot see a permit's record and is not going to
 * forge its way in. A person can, in their own browser, as the portal
 * intends. So the run does everything either side of the looking -- works out
 * which permits could have been continued, puts the record link for each on
 * the dev-only `/attention` page, takes down the answer there, and launches
 * Claude Code on the document the next time this runs.
 *
 * It used to stop in the middle and prompt in the terminal. A slip there was
 * thrown away with "run again", and an agenda can name a permit before the
 * portal shows its record, which a prompt could only refuse; the page keeps
 * a location link for those and leaves them listed until the record appears.
 * See `scripts/lib/permit-checks.mjs`.
 *
 * It is worth that interruption because of what the gap costs a reader. The
 * agenda is published, then the hearing is continued, and the Council does
 * not reissue the agenda; somebody who reads the published agenda and comes
 * to the hearing finds nothing happening, and the portal is the only place
 * that was ever said. A continuance is also the first evidence a permit spans
 * sittings, which is the moment it becomes a project -- see
 * `prompts/record-continuance.md`, and the Marshland entry in
 * `src/lib/projects.ts` for why the transcriber cannot make that call.
 *
 * `scripts/lib/continuances.mjs` is everything here that is a pure function
 * of the pages, `scripts/lib/permit-checks.mjs` the files the answers live
 * in; this file only reports and launches another process.
 */
import { spawn } from "node:child_process"
import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { sittingDate } from "./lib/continuances.mjs"
import { ATTENTION_URL } from "./lib/attention.mjs"
import { easternToday, markWritten, permitReport } from "./lib/permit-checks.mjs"

const ROOT = path.join(import.meta.dirname, "..")
const CACHE = path.join(ROOT, ".cache", "continuances")
const PROMPT = path.join(import.meta.dirname, "prompts", "record-continuance.md")

const args = process.argv.slice(2)
const flag = (name) => args.includes(`--${name}`)

/**
 * The day to treat as today. `--as-of=2026-10-01` is what makes this run
 * checkable at all: most of the year no permit is on a sitting still to come,
 * so without it the only observable behaviour is "nothing to check" and a
 * broken page scan would look exactly the same. It also answers what the run
 * would have asked on the day an agenda was published.
 */
function asOf() {
  const given = args.find((a) => a.startsWith("--as-of="))?.slice("--as-of=".length)
  if (!given) return easternToday()
  if (!/^\d{4}-\d{2}-\d{2}$/.test(given)) {
    console.error(`--as-of wants YYYY-MM-DD, not ${given}`)
    process.exit(1)
  }
  return given
}

const readableDate = (date) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
    year: "numeric",
  })

const { items, continuances: found } = await permitReport(asOf())

console.log(`${"=".repeat(60)}\n  permits on sittings still to come\n${"=".repeat(60)}`)

if (!items.length) console.log("\n  No permit on an upcoming sitting is waiting to be checked.")

for (const item of items) {
  console.log(`\n  ${item.number} — ${readableDate(item.date)}`)
  if (item.url) console.log(`  ${item.url}`)
  else if (item.location) console.log(`  no record yet; waiting at ${item.location}`)
  else console.log("  no record id in src/lib/data/permits.json")
  if (!item.wrapped)
    console.log(
      `  printed but not wrapped in <PermitRecord>: src/routes/calendar/meetings/${item.meeting}/${item.item}/`,
    )
}

/**
 * The questions are asked on the page, not here: a run inside
 * `metadata:update` used to stop for them, and every slip was a "run again".
 */
if (items.length) {
  console.log(`\n  Check them, and record any continuance, at`)
  console.log(`    npm run dev   then   ${ATTENTION_URL}#permits`)
}

if (flag("list")) process.exit(0)

if (!found.length) {
  console.log("\n  No continuance recorded and waiting to be written up.\n")
  process.exit(0)
}

await mkdir(CACHE, { recursive: true })
const durable = (await readFile(PROMPT, "utf8")).trimEnd()
let failed = 0

for (const item of found) {
  /**
   * What the person typed is passed as what they typed, not as fact. Claude
   * is asked to read the document and contradict it where the two disagree,
   * because the failure that matters is one-sided: a reader told a hearing is
   * continued when it is not stays home and misses it, where a reader told it
   * stands when it does not has merely made a trip.
   */
  const material = [
    "",
    "---",
    "",
    "## The continuance to record",
    "",
    `- **Permit:** \`${item.number}\``,
    `- **Portal record:** ${item.url}`,
    `- **Was on:** ${readableDate(sittingDate(item.meeting))} (\`${item.meeting}\`)`,
    `- **Item page:** \`src/routes/calendar/meetings/${item.meeting}/${item.item}/\``,
    `- **Continued to, as entered by hand:** ${readableDate(item.date)} (\`${item.date}\`)`,
    `- **The document:** ${item.file ? `\`${item.file}\`` : "none supplied — record the date alone"}`,
    "",
    item.file
      ? "Read the document first and check it against the date above before you change anything."
      : "No document was supplied, so the date above is unverified: say so in your report, and do not state on any page that the document says anything.",
    "",
  ].join("\n")

  const prompt = `${durable}\n${material}`
  const promptPath = path.join(CACHE, `${item.meeting}-${item.number}.md`)
  await writeFile(promptPath, prompt)

  console.log(`\n${"=".repeat(60)}\n  ${item.number} → ${item.date}\n${"=".repeat(60)}`)
  console.log(`  prompt: ${path.relative(ROOT, promptPath)}`)

  if (flag("prompt-only")) continue

  const code = await new Promise((resolve) => {
    const claude = spawn("claude", [prompt], { stdio: "inherit", cwd: ROOT })
    claude.on("error", (err) => {
      console.error(
        err.code === "ENOENT"
          ? `  Claude Code is not on PATH. The prompt is written; run it yourself:\n    claude "$(cat ${path.relative(ROOT, promptPath)})"`
          : `  ${err.message}`,
      )
      resolve(1)
    })
    claude.on("exit", (status) => resolve(status ?? 0))
  })
  // Marked only once Claude Code has finished cleanly, so a session that
  // failed or was abandoned is launched again next run.
  if (code !== 0) failed++
  else await markWritten(item.key)
}

console.log(
  failed
    ? `\n  ${failed} of ${found.length} write-ups exited non-zero; review the diff before committing\n`
    : `\n  ${found.length} continuance(s) recorded; review the diff before committing\n`,
)
process.exit(failed ? 1 : 0)
