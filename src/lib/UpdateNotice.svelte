<!--
  The card at the head of an issue guide pointing a reader at what has changed:
  since the version they last read, where their browser remembers one, and at
  the most recent update where it does not. The rules are `$lib/update-notice`.

  Drawn only after mount. What a reader last read is in their browser and
  nowhere else, so the prerendered page cannot know which card to draw, and a
  guess would flash the wrong sentence before hydration corrected it. A reader
  with no script gets no card, and still has the History menu in the byline.
-->
<script lang="ts">
  import { onMount } from "svelte"
  import { formatLongDate } from "$lib/calendar"
  import { Router, type Issue } from "$lib/router"
  import {
    noticeFor,
    parseSeen,
    storageKey,
    visit,
    type Notice,
    type Seen,
    type Versions,
  } from "$lib/update-notice"

  let { issue, versions }: { issue: Issue; versions: Versions } = $props()

  let seen = $state<Seen | null>(null)
  const notice: Notice = $derived(seen ? noticeFor(seen, versions) : null)

  function save(next: Seen) {
    seen = next
    try {
      localStorage.setItem(storageKey(issue), JSON.stringify(next))
    } catch {
      // Storage refused: the card works for this page view and is forgotten.
    }
  }

  onMount(() => {
    let raw: string | null = null
    try {
      raw = localStorage.getItem(storageKey(issue))
    } catch {
      // Nothing remembered, so the reader is treated as new.
    }
    if (versions.length) save(visit(parseSeen(raw), versions[0].id))
  })

  function dismiss() {
    if (seen) save({ ...seen, dismissed: versions[0].id })
  }
</script>

{#if notice}
  <div
    class="relative mt-3 rounded border border-sky-200 bg-sky-50 py-2 pr-10 pl-3 text-sm text-slate-800 print:hidden"
    role="note"
  >
    <p class="m-0">
      {#if notice.kind === "since"}
        It looks like you last read the version of this article published on {formatLongDate(
          notice.date,
        )}, click <a href={Router.issueHistory(issue, notice.version)}>here</a> to see what's changed.
      {:else}
        Looking for what's changed? Click <a href={Router.issueHistory(issue, notice.version)}
          >here</a
        > to see what's new in the most recent update.
      {/if}
    </p>
    <button
      type="button"
      class="absolute top-1 right-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded text-lg leading-none text-slate-500 hover:bg-sky-100 hover:text-slate-800"
      aria-label="Close until the next update"
      onclick={dismiss}
    >
      <span aria-hidden="true">&times;</span>
    </button>
  </div>
{/if}
