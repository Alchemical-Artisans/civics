<script lang="ts">
  import PermitRecord from "$lib/PermitRecord.svelte"
  import { Router } from "$lib/router"

  const MEETING = "city-council-2026-12-08"
  const ITEM = "tag-days"
</script>

<p><strong><u>Tag Days</u></strong>: <em>with Police approval</em></p>

<ul>
  <li>
    <strong>12.4.1.</strong>
    <strong><u><PermitRecord number="TAGD-26-16" />-</u></strong>
    <em>HHS Boys Basketball Booster</em>, January 15<sup>th</sup>, 16<sup>th</sup>, and 17<sup
      >th</sup
    >
  </li>
</ul>

<hr />

<ul>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/application`)} target="_blank" rel="noopener">
      Tag Day Permit, TAGD-26-16, Haverhill High Boys Basketball Boosters<span class="sr-only">
        , PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a
      href={Router.excerpt(MEETING, `${ITEM}/market-basket-letters`)}
      target="_blank"
      rel="noopener"
    >
      Permission letters from Demoulas Super Markets, Inc., November 17, 2026<span class="sr-only">
        , PDF, three pages, opens in a new tab</span
      >
    </a>
  </li>
</ul>
