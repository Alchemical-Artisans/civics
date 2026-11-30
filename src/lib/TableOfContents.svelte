<!--
  An authored page's contents: its h2s, with their h3s under them, each a
  link to the heading's own `id`. Built from `contents()` in `$lib/contents`,
  which reads the page's headings, so the list cannot disagree with them.

  A component, and everything in it classed, so the page history's reader
  (`scripts/lib/article-text.mjs`) never mistakes it for the article: a
  contents list is a view of the headings, which the history already has.
-->
<script lang="ts">
  import type { ContentsEntry } from "$lib/contents"

  let { entries, class: className = "" }: { entries: ContentsEntry[]; class?: string } = $props()

  /** Each h2 with the h3s that follow it before the next h2. */
  const sections = $derived.by(() => {
    const out: { entry: ContentsEntry; children: ContentsEntry[] }[] = []
    for (const entry of entries) {
      if (entry.level === 2 || !out.length) out.push({ entry, children: [] })
      else out.at(-1)!.children.push(entry)
    }
    return out
  })
</script>

<nav
  aria-labelledby="contents-heading"
  class="not-prose my-4 rounded-md border border-slate-200 bg-slate-50 px-4 py-3 text-sm {className}"
>
  <h2 id="contents-heading" class="m-0 text-sm font-semibold text-slate-700">Contents</h2>
  <ol class="m-0 mt-2 list-none space-y-1.5 p-0">
    {#each sections as { entry, children } (entry.id)}
      <li class="m-0">
        <a href="#{entry.id}" class="font-medium text-slate-800 hover:underline">{entry.title}</a>
        {#if children.length}
          <ol class="m-0 mt-1 flex list-none flex-wrap gap-x-3 gap-y-0.5 p-0 pl-3 text-slate-600">
            {#each children as child (child.id)}
              <li class="m-0">
                <a href="#{child.id}" class="hover:text-slate-900 hover:underline">{child.title}</a>
              </li>
            {/each}
          </ol>
        {/if}
      </li>
    {/each}
  </ol>
</nav>
