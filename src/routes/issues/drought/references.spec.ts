import { readFileSync } from "node:fs"
import { describe, expect, it } from "vitest"
import { Router } from "$lib/router"
import { REFERENCES, type Reference } from "./references"

const read = (file: string) => readFileSync(new URL(file, import.meta.url), "utf8")

/** A document cited at several pages, or a video at several minutes, is one source. */
const bare = (href: string) => href.replace(/#.*$/, "")

const flatten = (refs: Reference[]): Reference[] =>
  refs.flatMap((r) => [r, ...flatten(r.parts ?? [])])
const entries = flatten(REFERENCES.flatMap((g) => g.entries))
const listed = new Set(entries.flatMap((r) => [r.href, ...(r.also ?? [])]).map(bare))

/**
 * Every source the guide's prose and timeline link, read off their source:
 * literal addresses, and the `Router` calls that name a file or a page here.
 * Comments are dropped first -- they cite where code came from, which is not
 * the guide citing anything.
 */
function cited(source: string): string[] {
  const code = source
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
  const urls = [...code.matchAll(/https?:\/\/[^\s"'`)<>{}\]]+/g)]
    .map((m) => m[0])
    // `schema.org` is the share metadata's vocabulary, and the bare HC Media
    // prefix is `timeline.ts`'s `video()` helper, completed by each call.
    .filter((u) => !u.startsWith("https://schema.org") && !/\/video\/\$?$/.test(u))
  const references = [...code.matchAll(/Router\.reference\(\s*"([^"]+)"/g)].map((m) =>
    Router.reference(m[1]),
  )
  const stored = [...code.matchAll(/Router\.storedReference\(\s*"([^"]+)"/g)].map((m) =>
    Router.storedReference(m[1]),
  )
  const videos = [...code.matchAll(/\bvideo\(\s*"([^"]+)"\s*\)/g)].map(
    (m) => `http://haverhillcommunitytv.org/video/${m[1]}`,
  )
  const items = [
    ...code.matchAll(/Router\.meetingItem\(\s*"([^"]+)"\s*,\s*"([^"]+)"\s*,?\s*\)/g),
  ].map((m) => Router.meetingItem(m[1], m[2]))
  // A figure drawn on the page is a picture out of a source, which the
  // figure links and this list carries; the image file is not a source.
  return [...urls, ...references, ...stored, ...videos, ...items]
    .map(bare)
    .filter((s) => !/\.(png|jpe?g|svg)$/i.test(s))
}

describe("the drought guide's References", () => {
  it("lists every source the page and its timeline link", () => {
    const sources = new Set([...cited(read("./+page.svelte")), ...cited(read("./timeline.ts"))])
    const missing = [...sources].filter((s) => !listed.has(s))
    expect(missing).toEqual([])
  })

  it("lists every file of the DEIR's appendix, Appendix D's six studies included", () => {
    const appendix = entries.filter((r) => r.href.includes("/radial-collector-well-deir/"))
    // Appendices A to I, Appendix D whole, and D-1 to D-6.
    expect(appendix).toHaveLength(15)
    expect(new Set(appendix.map((r) => r.href)).size).toBe(15)
  })

  it("gives every entry something to link: its own title, or else our description", () => {
    expect(entries.filter((r) => !r.title && !r.description)).toEqual([])
  })

  it("lists each source once", () => {
    const all = entries.flatMap((r) => [r.href, ...(r.also ?? [])]).map(bare)
    expect(all.length).toBe(new Set(all).size)
  })
})
