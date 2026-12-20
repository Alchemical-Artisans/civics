<script lang="ts">
  import Link from "./Link.svelte"
  import { REFERENCES, type Reference } from "./references"

  // The guide's References section: every source it links, grouped by who
  // published it, from `references.ts`. A component rather than markup in
  // the page because `$lib/contents` reads the page's own `<h3>`s into its
  // contents list, and a group heading written as `{group.heading}` there
  // would arrive as that expression rather than its words.
  //
  // An entry with a `title` quotes it and links it, any description after;
  // one without links its description, which is all there is to say.
</script>

{#snippet entry(ref: Reference)}
  <li>
    {#if ref.internal}
      <a href={ref.href}>{ref.description}</a>
    {:else if ref.title}
      <Link href={ref.href}>"{ref.title}"</Link>
      {#if ref.description}{ref.description}{/if}
    {:else}
      <Link href={ref.href}>{ref.description}</Link>
    {/if}
    {#if ref.parts}
      <ul>
        {#each ref.parts as part (part.href)}
          {@render entry(part)}
        {/each}
      </ul>
    {/if}
  </li>
{/snippet}

{#each REFERENCES as group (group.heading)}
  <h3>{group.heading}</h3>
  <ul>
    {#each group.entries as ref (ref.href)}
      {@render entry(ref)}
    {/each}
  </ul>
{/each}
