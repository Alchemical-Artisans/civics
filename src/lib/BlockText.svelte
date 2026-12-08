<!--
  The words of one block of the drought guide, links drawn as links.

  A block's text carries its links as `[label](address)`, and a token run is
  what `runs()` makes of them: one anchor per link, not one per word. An
  address of the form `ref:file` is one of the site's own committed references
  and is resolved here, the way the article itself resolves it; `item:meeting/item`
  is an agenda item's page on this site, and opens in place rather than in a
  new tab, being neither a file nor somewhere else.
-->
<script lang="ts">
  import { Router } from "$lib/router"
  import { runs, type Token } from "$lib/text-diff"

  let { tokens }: { tokens: Token[] } = $props()

  const SPACE = " "
  const inSite = (href: string) => href.startsWith("item:")
  const address = (href: string) => {
    if (href.startsWith("ref:")) return Router.reference(href.slice(4))
    if (inSite(href)) {
      const [meeting, item] = href.slice(5).split("/")
      return Router.meetingItem(meeting, item)
    }
    return href
  }
</script>

{#each runs(tokens) as run, i (i)}{#if run.href && inSite(run.href)}{SPACE}<a
      href={address(run.href)}>{run.text.trimStart()}</a
    >{:else if run.href}{SPACE}<a
      href={address(run.href)}
      target="_blank"
      rel="external noopener noreferrer">{run.text.trimStart()}</a
    >{:else}{run.text}{/if}{/each}
