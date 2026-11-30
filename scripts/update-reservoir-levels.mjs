#!/usr/bin/env node
/**
 * Record the reservoir elevations the Water Department publishes, for
 * `/issues/drought`'s reservoir chart.
 *
 * Reads the status page, follows its "View Current Reservoir Levels" link to
 * whichever PDF it names today, reads every labelled reading off that sheet
 * (see `scripts/lib/reservoir-levels.mjs` for how and why) and folds them into
 * `src/lib/data/reservoir-levels.json`. Readings accumulate: each sheet is a
 * window of days, and the record is every day any sheet has printed.
 *
 * Each sheet is kept in `.cache/reservoir-levels/` under its own filename,
 * since the city replaces the file rather than updating it and the address of
 * last week's sheet stops being linked from anywhere.
 */
import { spawnSync } from "node:child_process"
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { USER_AGENT, retrying } from "./lib/haverhill.mjs"
import { writeDataFile } from "./lib/data-file.mjs"
import {
  STATUS_PAGE,
  bboxWords,
  levelsPdfUrl,
  mergeReadings,
  parseSheet,
} from "./lib/reservoir-levels.mjs"

const ROOT = path.join(import.meta.dirname, "..")
export const LEVELS_FILE = path.join(ROOT, "src", "lib", "data", "reservoir-levels.json")
const CACHE = path.join(ROOT, ".cache", "reservoir-levels")
const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" })

const get = (url, label) =>
  retrying(label, async () => {
    const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return Buffer.from(await res.arrayBuffer())
  })

console.log("  reading the Water Department's reservoir levels...")
const page = (await get(STATUS_PAGE, "fetch status page")).toString("utf8")
const url = levelsPdfUrl(page)
if (!url) {
  console.error(`  no "daily-levels" PDF linked from ${STATUS_PAGE}; the page has changed`)
  process.exit(1)
}

mkdirSync(CACHE, { recursive: true })
const file = path.join(CACHE, path.basename(new URL(url).pathname))
if (!existsSync(file)) writeFileSync(file, await get(url, "fetch levels sheet"))

const pdf = spawnSync("pdftotext", ["-bbox", file, "-"], { encoding: "utf8" })
if (pdf.error?.code === "ENOENT") {
  console.error("  pdftotext not found: install poppler-utils to read the levels sheet")
  process.exit(1)
}
if (pdf.status !== 0) {
  console.error(`  pdftotext failed on ${file}: ${pdf.stderr}`)
  process.exit(1)
}

let sheet
try {
  sheet = parseSheet(bboxWords(pdf.stdout))
} catch (err) {
  console.error(`  ${path.basename(file)} does not read the way the levels sheet did:`)
  console.error(`    ${err.message}`)
  console.error(`  nothing was recorded; read the sheet at ${url}`)
  process.exit(1)
}

const stored = existsSync(LEVELS_FILE)
  ? JSON.parse(readFileSync(LEVELS_FILE, "utf8"))
  : { readings: [], sheets: [] }
const { record, added, revised } = mergeReadings(stored, sheet, { url, fetched: today })
await writeDataFile(LEVELS_FILE, record)

console.log(
  `  sheet last updated ${sheet.updated}: ${sheet.readings.length} reading(s), ${added.length} new`,
)
for (const r of revised)
  console.log(`  REVISED by the city: ${r.reservoir} on ${r.date}, ${r.was} -> ${r.elevation} ft`)
