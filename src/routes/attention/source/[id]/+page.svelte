<script lang="ts">
  import { enhance } from "$app/forms"
  import Diff from "$lib/Diff.svelte"
  import { Router } from "$lib/router"

  let { data } = $props()
  const s = $derived(data.source)
  const button =
    "rounded border border-slate-300 bg-white px-2 py-0.5 text-xs hover:bg-slate-100 disabled:opacity-50"
  let answered = $state<string | null>(null)
</script>

<svelte:head><title>Changed source -- Attention</title></svelte:head>

<main class="mx-auto max-w-6xl px-4 py-6">
  <p class="text-sm"><a href={Router.attention("sources")}>&larr; Back to the attention page</a></p>
  <h1 class="mt-2">What changed</h1>
  <p class="text-sm text-slate-600">
    Cited by <code>/issues/{s.slug}</code> -- <b>{s.status}</b>
    {#if s.since}· baseline from {s.since}{/if}
    {#if s.changed}· changed {s.changed}{/if}
  </p>
  <p class="text-sm break-all">
    <a href={s.url} target="_blank" rel="external noopener noreferrer">{s.url}</a>
  </p>

  <!-- The answer here posts to the attention page's own action, the one
       its list uses, so there is one way an answer gets written. -->
  <form
    method="POST"
    action="{Router.attention()}?/issue"
    class="my-3 flex items-center gap-2"
    use:enhance={() =>
      async ({ result }) => {
        answered =
          result.type === "success"
            ? String(result.data?.message ?? "done")
            : result.type === "failure"
              ? String(result.data?.message ?? "failed")
              : result.type
      }}
  >
    <input type="hidden" name="id" value={s.id} />
    <button name="answer" value="accept" class={button} disabled={!!answered}
      >Accept new version</button
    >
    <button name="answer" value="ignore" class={button} disabled={!!answered}>Stop watching</button>
    {#if answered}<span class="text-xs text-slate-600">{answered}</span>{/if}
  </form>

  {#if data.redline}
    <Diff
      parts={[{ kind: "text", redline: data.redline }]}
      name={s.url}
      unit={{ one: "sentence", many: "sentences" }}
    />
  {:else}
    <p class="text-sm text-slate-600">
      The {data.missing} version's text was never kept -- a file rather than a web page, or a fresh
      <code>.cache/</code> -- so there is nothing to compare.
    </p>
  {/if}
</main>
