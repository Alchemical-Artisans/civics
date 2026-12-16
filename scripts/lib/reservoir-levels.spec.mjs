import { readFileSync } from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import { bboxWords, levelsPdfUrl, mergeReadings, parseSheet } from "./reservoir-levels.mjs"

/**
 * The first sheet the city published, 30 November 2026, as `pdftotext -bbox`
 * gives it -- word boxes only.
 */
const FIRST = bboxWords(
  readFileSync(path.join(import.meta.dirname, "reservoir-levels.fixture.txt"), "utf8"),
)

const shift = (words, from, to) => words.map((w) => (w.text === from ? { ...w, text: to } : w))

describe("levelsPdfUrl", () => {
  it("finds the levels sheet among the page's PDFs", () => {
    const html = `<a href="/a/agenda.pdf">x</a>
      <a class="btn" href="https://cdn.example/media/jsg/20261130_daily-levels-website-dashboard-landscape.pdf">View</a>`
    expect(levelsPdfUrl(html)).toBe(
      "https://cdn.example/media/jsg/20261130_daily-levels-website-dashboard-landscape.pdf",
    )
    expect(levelsPdfUrl(`<a href="/a/agenda.pdf">x</a>`)).toBeNull()
  })

  it("makes the root-relative link the page has used since December 2026 absolute", () => {
    expect(
      levelsPdfUrl(`<a href="/media/xtvjulg1/daily-levels-website-dashboard-121526.pdf">View</a>`),
    ).toBe(
      "https://media-001-us.cdn.govstack.com/haverhillma-003-us/media/xtvjulg1/daily-levels-website-dashboard-121526.pdf",
    )
  })
})

describe("parseSheet", () => {
  const sheet = parseSheet(FIRST)

  it("reads the table's date", () => {
    expect(sheet.updated).toBe("2026-11-24")
  })

  it("reads every labelled reading, matched to the date under it, and no axis tick", () => {
    expect(sheet.readings.map((r) => `${r.reservoir} ${r.date} ${r.elevation}`)).toEqual([
      "Crystal Lake 2026-11-19 145.1",
      "Crystal Lake 2026-11-24 145",
      "Kenoza Lake 2026-11-19 97.1",
      "Kenoza Lake 2026-11-24 96.7",
      "Millvale Reservoir 2026-11-19 38.1",
      "Millvale Reservoir 2026-11-24 39.3",
      "Round Pond 2026-11-20 151.1",
    ])
  })

  it("stops where the table and the chart disagree", () => {
    // Kenoza's 11/24 label is the only 96.7 on the sheet bar the table's.
    const words = FIRST.map((w) => (w.text === "96.7" && w.y0 < 400 ? { ...w, text: "96.2" } : w))
    expect(() => parseSheet(words)).toThrow(/table says 96.7.*chart 96.2/)
  })

  it("stops where a reservoir's full elevation moves", () => {
    expect(() => parseSheet(shift(FIRST, "114.5", "114.0"))).toThrow(/full elevation/)
  })

  it("stops where the sheet has no date", () => {
    expect(() => parseSheet(FIRST.filter((w) => w.text !== "2026"))).toThrow(/Last updated/)
  })
})

describe("mergeReadings", () => {
  const sheet = parseSheet(FIRST)
  const first = mergeReadings({ readings: [], sheets: [] }, sheet, {
    url: "https://cdn/a.pdf",
    fetched: "2026-11-30",
  })

  it("keeps every reading with the sheet it came from", () => {
    expect(first.added).toHaveLength(7)
    expect(first.record.readings[0].sheet).toBe("https://cdn/a.pdf")
    expect(first.record.sheets).toEqual([
      { url: "https://cdn/a.pdf", updated: "2026-11-24", fetched: "2026-11-30" },
    ])
  })

  it("never drops a day a later sheet leaves out, and reports a revision", () => {
    const later = {
      updated: "2026-11-27",
      readings: [
        { reservoir: "Kenoza Lake", date: "2026-11-24", elevation: 96.6 },
        { reservoir: "Kenoza Lake", date: "2026-11-27", elevation: 96.4 },
      ],
    }
    const next = mergeReadings(first.record, later, { url: "https://cdn/b.pdf", fetched: "x" })
    expect(next.record.readings).toHaveLength(8)
    expect(next.added).toHaveLength(1)
    expect(next.revised).toEqual([
      { reservoir: "Kenoza Lake", date: "2026-11-24", elevation: 96.6, was: 96.7 },
    ])
    expect(next.record.sheets).toHaveLength(2)
  })
})

/**
 * The sheet of 1 December 2026, which added a "Measured" date to every table
 * row and whose Crystal Lake label for 12/1 Excel nudged off its date.
 */
describe("parseSheet, the sheet of 1 December 2026", () => {
  const SECOND = bboxWords(
    readFileSync(path.join(import.meta.dirname, "reservoir-levels.fixture-2.txt"), "utf8"),
  )
  const sheet = parseSheet(SECOND)

  it("reads the table past its Measured column", () => {
    expect(sheet.table["Crystal Lake"]).toEqual({
      current: 144.8,
      full: 151.1,
      below: 6.3,
      measured: "2026-12-01",
    })
  })

  it("takes a nudged label the table vouches for", () => {
    expect(sheet.readings).toContainEqual({
      reservoir: "Crystal Lake",
      date: "2026-12-01",
      elevation: 144.8,
    })
  })

  it("still refuses a nudged label the table does not state", () => {
    // The chart's label only, not the table's cell, which sits far to the left.
    const label = SECOND.map((w) =>
      w.text === "144.8" && w.cx > 380 ? { ...w, text: "144.7" } : w,
    )
    expect(() => parseSheet(label)).toThrow(/does not stand over a date/)
  })
})
