import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { contents, headingCount } from "./contents"

const page = (path: string) => readFileSync(new URL(`../routes/${path}`, import.meta.url), "utf8")

describe("contents", () => {
  it("reads each heading's id and words, without its own # link", () => {
    const source = `<script>const a = "<h2 id=\\"no\\">x</h2>"</script>
      <!-- <h2 id="commented">Gone</h2> -->
      <h2 id="water">
        Water &amp; Sewer<a class="heading-anchor" href="#water" aria-label="Link to this section"
          >#</a
        >
      </h2>
      <h3 id="wells">Well Usage</h3>`
    expect(contents(source)).toEqual([
      { level: 2, id: "water", title: "Water & Sewer" },
      { level: 3, id: "wells", title: "Well Usage" },
    ])
  })

  it("lists every heading of the drought guide, each with an address of its own", () => {
    const source = page("issues/drought/+page.svelte")
    const entries = contents(source)
    expect(entries.length).toBe(headingCount(source))
    expect(new Set(entries.map((e) => e.id)).size).toBe(entries.length)
    // Each heading links to itself, and to nothing else.
    for (const { id } of entries)
      expect(source).toMatch(new RegExp(`class="heading-anchor"\\s+href="#${id}"`))
  })
})
