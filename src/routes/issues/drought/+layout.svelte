<!--
  The drought page, with the city's own acts on it beside the reading.

  **The layout owns the two columns rather than the page.** Everything on
  `/issues/drought` is the page's -- its heading, its charts, its paragraphs -- and
  wrapping all of that in a grid would have meant indenting the whole page to
  put one column beside it. A layout renders `{@render children()}` into the
  first column and the timeline into the second, which is the same shape the
  election's own layout has and leaves the page itself untouched.

  The timeline is `FoldedTimeline` over `DROUGHT_TIMELINE`, not
  `ProjectTimeline`: the drought is a subject this site reports on rather than
  an undertaking in `PROJECTS`, and the bar's Projects menu is what `PROJECTS`
  lists.

  Two columns only from `lg`. Below it the timeline follows the reading, which
  is the right order on a phone: the page is what a reader came for and the
  record of sittings is what they turn to afterwards.

  **A third from `xl`: the contents, on the left, the way Wikipedia sets
  them.** Sticky in its own column so it travels the length of the article.
  It is the page's list, read off the page's headings by its own server load,
  so it reaches the layout through `page.data` -- a layout's own `data` does
  not carry its page's. Narrower than `xl` there is no room for it, and the
  page draws a closed "Contents" toggle at its head instead. The container
  widens to `7xl` with it, so the article keeps the width it had beside the
  timeline.
-->
<script lang="ts">
  import { page } from "$app/state"
  import FoldedTimeline from "$lib/FoldedTimeline.svelte"
  import TableOfContents from "$lib/TableOfContents.svelte"
  import type { ContentsEntry } from "$lib/contents"
  import { DROUGHT_TIMELINE } from "./timeline"

  let { data, children } = $props()

  // The page history is not the article, and the article's timeline beside it
  // would be the latest one's next to a version that may be weeks older.
  // Matched on the route id, never the URL: see `SiteHeader`'s own note.
  const inHistory = $derived(page.route.id?.startsWith("/issues/drought/history") ?? false)
  const contents = $derived((page.data.contents as ContentsEntry[] | undefined) ?? [])
</script>

{#if inHistory}
  <div class="mx-auto max-w-3xl px-4 py-8">
    {@render children()}
  </div>
{:else}
  <div class="mx-auto max-w-6xl px-4 py-8 xl:max-w-7xl">
    <div
      class="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] xl:grid-cols-[12rem_minmax(0,2fr)_minmax(0,1fr)] print:block"
    >
      {#if contents.length}
        <!-- `self-stretch` so the column is the grid row's full height, which
             is what lets the sticky list inside it travel with the reader. -->
        <aside class="hidden self-stretch xl:block print:hidden">
          <TableOfContents entries={contents} />
        </aside>
      {/if}
      <!-- `min-w-0` so the page's own wide things -- a table of the city's,
         a chart's own box -- scroll inside this column instead of widening
         it and squeezing the timeline out. -->
      <div class="min-w-0">
        {@render children()}
      </div>

      <!-- Unfolded. The fold holds the record back so it is not in the way of
         what a reader can still act on, which is the right trade on a
         project with sittings still to come. Here what is ahead is two
         steps nobody has dated -- the tiered-rates analysis and the Methuen
         connection -- and folding leaves those two showing with the six
         meetings that actually happened hidden behind an arrow. The record
         is what this page is about. -->
      <div class="print:break-before-page">
        <FoldedTimeline entries={DROUGHT_TIMELINE} today={data.today} fold={false} />
      </div>
    </div>
  </div>
{/if}
