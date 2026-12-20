<script lang="ts">
  import type { Snippet } from "svelte"
  import type { HTMLAnchorAttributes } from "svelte/elements"

  // A citation on the drought guide: every link to a source opens in a new tab
  // and says it leaves the site, so it is written once here rather than as the
  // same three attributes on nearly a hundred links. Anything else an anchor
  // takes -- a class, an `aria-label` on a link holding only an image -- passes
  // through.
  //
  // For outbound links only. A page on this site keeps a plain `<a>`: it is
  // navigation, not a source, and `rel="external"` would say otherwise.
  //
  // The page history (`scripts/lib/article-text.mjs`) reads the page's source,
  // where a component is otherwise skipped whole, so it reads a `<Link>` as the
  // `<a>` this draws. Keep `href` a literal or a single `{CONSTANT}` it can
  // resolve, as the plain links were.
  let { href, children, ...rest }: HTMLAnchorAttributes & { href: string; children: Snippet } =
    $props()
</script>

<a {href} target="_blank" rel="external noopener noreferrer" {...rest}>{@render children()}</a>
