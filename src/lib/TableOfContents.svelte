<!--
  An authored page's contents: its h2s, with their h3s under them, each a
  link to the heading's own `id`. Built from `contents()` in `$lib/contents`,
  which reads the page's headings, so the list cannot disagree with them.

  **Two shapes, the way Wikipedia draws one.** `sidebar` is a column of its
  own beside the article, sticky so it stays in view while the reader
  scrolls, with the section they are in marked. It needs a column the page
  only has on a wide window, so below that the page draws `inline` instead:
  a closed "Contents" toggle at the head of the article, which costs one line
  until it is wanted. It was an open box listing every section there, which
  pushed the reading half a screen down before it began.

  The marking is the one part that needs a script -- which heading is on
  screen is not something a prerendered page can know -- and without it the
  sidebar is the same list unmarked. It is the last heading whose top has
  passed a line a little under the top of the window, worked out on scroll,
  which is what Wikipedia marks; an `IntersectionObserver` answers a
  different question (what is visible) and leaves nothing marked in a long
  section whose heading has scrolled away.

  A component, and everything in it classed, so the page history's reader
  (`scripts/lib/article-text.mjs`) never mistakes it for the article: a
  contents list is a view of the headings, which the history already has.
-->
<script lang="ts">
  import { onMount } from "svelte"
  import type { ContentsEntry } from "$lib/contents"

  let {
    entries,
    variant = "sidebar",
    class: className = "",
  }: { entries: ContentsEntry[]; variant?: "sidebar" | "inline"; class?: string } = $props()

  /** Each h2 with the h3s that follow it before the next h2. */
  const sections = $derived.by(() => {
    const out: { entry: ContentsEntry; children: ContentsEntry[] }[] = []
    for (const entry of entries) {
      if (entry.level === 2 || !out.length) out.push({ entry, children: [] })
      else out.at(-1)!.children.push(entry)
    }
    return out
  })

  /** The section the reader is in; null above the first heading. */
  let current = $state<string | null>(null)

  onMount(() => {
    if (variant !== "sidebar") return
    const headings = entries
      .map((e) => document.getElementById(e.id))
      .filter((h): h is HTMLElement => h !== null)
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.2
      let at: string | null = null
      for (const h of headings) {
        if (h.getBoundingClientRect().top <= line) at = h.id
        else break
      }
      current = at
    }
    const schedule = () => (frame ||= requestAnimationFrame(update))
    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      cancelAnimationFrame(frame)
    }
  })

  /** The h2 a marked h3 sits under, so both read as where the reader is. */
  const currentSection = $derived(
    sections.find(
      ({ entry, children }) => entry.id === current || children.some((c) => c.id === current),
    )?.entry.id ?? null,
  )

  const link = (id: string) =>
    id === current
      ? "font-semibold text-slate-900"
      : "text-slate-600 hover:text-slate-900 hover:underline"
</script>

{#snippet list()}
  <ol class="m-0 list-none space-y-1 p-0">
    {#each sections as { entry, children } (entry.id)}
      <li class="m-0">
        <a
          href="#{entry.id}"
          class="block py-0.5 no-underline {entry.id === currentSection && entry.id !== current
            ? 'font-medium text-slate-900'
            : link(entry.id)}"
          aria-current={entry.id === current ? "location" : undefined}>{entry.title}</a
        >
        {#if children.length}
          <ol class="m-0 list-none space-y-0.5 p-0 pl-3">
            {#each children as child (child.id)}
              <li class="m-0">
                <a
                  href="#{child.id}"
                  class="block py-0.5 no-underline {link(child.id)}"
                  aria-current={child.id === current ? "location" : undefined}>{child.title}</a
                >
              </li>
            {/each}
          </ol>
        {/if}
      </li>
    {/each}
  </ol>
{/snippet}

{#if variant === "sidebar"}
  <!-- Sticky inside its own grid column, so it travels the length of the
       article; scrolls on its own if the list is taller than the window. -->
  <nav
    aria-label="Contents"
    class="not-prose sticky top-4 max-h-[calc(100vh-2rem)] overflow-y-auto text-sm {className}"
  >
    <p class="m-0 mb-2 border-b border-slate-200 pb-1 text-sm font-semibold text-slate-700">
      Contents
    </p>
    <a
      href="#top"
      class="block py-0.5 no-underline {current === null
        ? 'font-semibold text-slate-900'
        : 'text-slate-600 hover:text-slate-900 hover:underline'}">(Top)</a
    >
    {@render list()}
  </nav>
{:else}
  <details class="not-prose group my-4 text-sm {className}">
    <summary
      class="inline-flex cursor-pointer list-none items-center gap-1.5 rounded border border-slate-300 px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 [&::-webkit-details-marker]:hidden"
    >
      <span aria-hidden="true" class="transition-transform group-open:rotate-90">&#x25B8;</span>
      Contents
    </summary>
    <nav aria-label="Contents" class="mt-2 border-l-2 border-slate-200 pl-3">
      {@render list()}
    </nav>
  </details>
{/if}
