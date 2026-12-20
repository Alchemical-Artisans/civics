<script lang="ts">
  import type { Snippet } from "svelte"

  // A section heading of the guide with its own `#` link, so a reader can copy
  // the address of a section. Svelte cannot build a tag name out of text --
  // `<h{level}>` is not markup -- so the level goes through `svelte:element`.
  // `$lib/contents` reads these out of the page source for the contents list,
  // so `level` and `id` must stay plain literals: `level={2} id="…"`.
  let { children, id, level }: { children: Snippet; id: string; level: 2 | 3 } = $props()
</script>

<svelte:element this={`h${level}`} {id}>
  {@render children()}<a class="heading-anchor" href="#{id}" aria-label="Link to this section">#</a>
</svelte:element>
