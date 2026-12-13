import { describe, expect, it } from "vitest"
import { DEVICES, TOTAL } from "./technology"

/**
 * The list prints its own TOTAL under the Total Qty column, so adding the
 * column up says no row was dropped or mistyped.
 */
describe("Technology surplus list", () => {
  it("adds up to the TOTAL the list prints", () => {
    const sum = DEVICES.reduce((running, device) => running + Number(device.quantity), 0)
    expect(sum).toBe(Number(TOTAL))
  })

  it("carries every row of the list", () => {
    expect(DEVICES).toHaveLength(59)
  })
})
