/**
 * An authored page's table of contents, read off its own headings.
 *
 * **The headings are the only copy.** A list written out beside them would be
 * a second place to rename a section, and the first one forgotten is a
 * contents line pointing at a heading that no longer says that. So the page's
 * server load imports the page's own source (`./+page.svelte?raw`) and this
 * reads every `<h2>` and `<h3>` carrying an `id` out of it, at build time --
 * the reader gets a plain list in the served HTML and no script.
 *
 * A heading with no `id` is left out, deliberately: it has no address to link
 * to, and `contents.spec.ts` fails when an issue guide has one.
 */
export type ContentsEntry = { id: string; title: string; level: 2 | 3 }

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" }

export function contents(source: string): ContentsEntry[] {
  const markup = source
    .replace(/^\s*<script\b[^>]*>[\s\S]*?<\/script>/, "")
    .replace(/<!--[\s\S]*?-->/g, "")
  return [...markup.matchAll(/<h([23])\s+id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => ({
    level: Number(m[1]) as 2 | 3,
    id: m[2],
    title: m[3]
      // The heading's own `#` link is not part of its title.
      .replace(/<a\b[^>]*\bheading-anchor\b[\s\S]*?<\/a\s*>/g, "")
      .replace(/<[^>]+>/g, "")
      .replace(/&(\w+);/g, (whole, name) => ENTITIES[name] ?? whole)
      .replace(/\s+/g, " ")
      .trim(),
  }))
}

/** Every heading of the page, with or without an `id`, for the check that none was missed. */
export const headingCount = (source: string) =>
  [
    ...source
      .replace(/^\s*<script\b[^>]*>[\s\S]*?<\/script>/, "")
      .replace(/<!--[\s\S]*?-->/g, "")
      .matchAll(/<h[23][\s>]/g),
  ].length
