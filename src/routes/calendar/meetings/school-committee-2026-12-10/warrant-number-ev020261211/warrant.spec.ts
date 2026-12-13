import { describe, expect, it } from "vitest"
import { LINES, TOTAL } from "./warrant"

/**
 * A thousand lines transcribed off a twenty-one-page print cannot be
 * proofread by eye, but the warrant states its own total, and so do its cover
 * sheet and the agenda item the Committee votes on. Adding the lines up is
 * what says the transcription is complete: a row dropped, a row duplicated or
 * a figure mistyped moves the sum away from the $2,182,901.16 all three print.
 */
describe("Warrant EV20261211", () => {
  /** Cents, to avoid float drift; a credit prints as `-$74.95`. */
  const cents = (printed: string) => {
    const digits = Number(printed.replace(/[^\d]/g, ""))
    return printed.startsWith("-") ? -digits : digits
  }

  it("adds up to the total the warrant, its cover sheet and the agenda print", () => {
    const sum = LINES.reduce((running, line) => running + cents(line.total), 0)
    expect(sum).toBe(cents(TOTAL))
  })

  it("carries every line of the warrant", () => {
    expect(LINES).toHaveLength(1030)
  })

  it("has no line without an amount", () => {
    expect(LINES.filter((line) => line.total === "")).toEqual([])
  })
})
