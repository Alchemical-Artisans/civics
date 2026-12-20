import { describe, expect, it } from "vitest"
import { precinctAt } from "./wards"

describe("precinctAt", () => {
  it("finds the precinct a point in the city lies in", () => {
    // Haverhill City Hall, 4 Summer St, as OpenStreetMap places it.
    const found = precinctAt([-71.0768104, 42.7781741])
    expect(found?.precinct.id).toMatch(/^\d-\d$/)
  })

  it("answers null outside the city's lines", () => {
    // Boston's State House.
    expect(precinctAt([-71.0637, 42.3588])).toBeNull()
  })
})
