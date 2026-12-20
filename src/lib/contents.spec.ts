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
    // Each heading links to itself, and to nothing else: a `<Heading>` draws
    // that link from its own `id`, a plain one writes it out.
    for (const { id } of entries)
      expect(source).toMatch(
        new RegExp(`<Heading\\s[^>]*id="${id}"|class="heading-anchor"\\s+href="#${id}"`),
      )
  })

  it("reads the drought guide's Heading component in order with plain headings", () => {
    const source = `<h2 id="a">One</h2>
      <Heading level={3} id="b">Two &amp; Three</Heading>
      <Heading level={2} id="c">Four</Heading>`
    expect(contents(source)).toEqual([
      { level: 2, id: "a", title: "One" },
      { level: 3, id: "b", title: "Two & Three" },
      { level: 2, id: "c", title: "Four" },
    ])
    expect(headingCount(source)).toBe(3)
  })
})
