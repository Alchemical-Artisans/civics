<script lang="ts">
  import { Router } from "$lib/router"

  const MEETING = "city-council-2026-12-08"
  const ITEM = "eagle-scout-ryan-dunn"
</script>

<p>6.1. President Jordan wishes to recognize Ryan Dunn for earning his Eagle Scout</p>

<hr />

<h2>Letter from President Timothy J. Jordan, November 30, 2026</h2>

<p>TO: City Councilors</p>

<p>President Jordan wishes to recognize Ryan Dunn for earning his Eagle Scout rank.</p>

<p>President Timothy J. Jordan</p>

<hr />

<ul>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/letter`)} target="_blank" rel="noopener">
      Letter from President Timothy J. Jordan, November 30, 2026<span class="sr-only">
        , PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
</ul>
