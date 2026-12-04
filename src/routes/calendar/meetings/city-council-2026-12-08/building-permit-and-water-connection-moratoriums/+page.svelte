<script lang="ts">
  import { Router } from "$lib/router"

  const MEETING = "city-council-2026-12-08"
  const ITEM = "building-permit-and-water-connection-moratoriums"
</script>

<p>
  15.1. Vice President Michitson requests a discussion on the pros and cons of temporary moratoriums
  on building permits and new water connections during the water supply emergency, and consideration
  of initiating the formal process for implementation
</p>

<hr />

<h2>Letter from Vice President John A. Michitson, December 4, 2026</h2>

<p>TO: President and Members of the City Council</p>

<p>
  Councilor Michitson requests a discussion on the pros and cons of temporary moratoriums on
  building permits and new water connections during the water supply emergency, and consideration of
  initiating the formal process for implementation.
</p>

<p>Vice President John A. Michitson</p>

<hr />

<ul>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/letter`)} target="_blank" rel="noopener">
      Letter from Vice President John A. Michitson, December 4, 2026<span class="sr-only">
        , PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.meetingItem("city-council-2026-12-01", "water-emergency-declaration-update")}>
      Water Emergency Declaration Update, City Council, December 1, 2026
    </a>
  </li>
  <li><a href={Router.drought()}>Haverhill&rsquo;s drought emergency</a></li>
</ul>
