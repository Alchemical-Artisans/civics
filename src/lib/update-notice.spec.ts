import { describe, expect, it } from "vitest"
import { noticeFor, parseSeen, visit, type Versions } from "./update-notice"

const VERSIONS: Versions = [
  { id: "2026-12-10", date: "2026-12-10" },
  { id: "2026-12-07", date: "2026-12-07" },
  { id: "2026-11-30", date: "2026-11-30" },
]

describe("update notice", () => {
  it("points a reader with nothing remembered at the latest update", () => {
    const seen = visit(null, "2026-12-10")
    expect(noticeFor(seen, VERSIONS)).toEqual({ kind: "latest", version: "2026-12-10" })
  })

  it("names the version a returning reader last read", () => {
    const seen = visit(visit(null, "2026-12-07"), "2026-12-10")
    expect(noticeFor(seen, VERSIONS)).toEqual({
      kind: "since",
      date: "2026-12-07",
      version: "2026-12-10",
    })
  })

  it("keeps saying so on the visits after", () => {
    const once = visit(visit(null, "2026-12-07"), "2026-12-10")
    expect(visit(once, "2026-12-10")).toBe(once)
  })

  it("links the first update a reader two behind has missed", () => {
    const seen = visit(visit(null, "2026-11-30"), "2026-12-10")
    expect(noticeFor(seen, VERSIONS)).toMatchObject({ date: "2026-11-30", version: "2026-12-07" })
  })

  it("stays closed until the next update", () => {
    const closed = { ...visit(null, "2026-12-10"), dismissed: "2026-12-10" }
    expect(noticeFor(visit(closed, "2026-12-10"), VERSIONS)).toBeNull()
    const later = visit(closed, "2026-12-20")
    expect(noticeFor(later, [{ id: "2026-12-20", date: "2026-12-20" }, ...VERSIONS])).toEqual({
      kind: "since",
      date: "2026-12-10",
      version: "2026-12-20",
    })
  })

  it("ignores whatever it did not write", () => {
    expect(parseSeen("not json")).toBeNull()
    expect(parseSeen('{"x":1}')).toBeNull()
    expect(parseSeen(null)).toBeNull()
  })
})
