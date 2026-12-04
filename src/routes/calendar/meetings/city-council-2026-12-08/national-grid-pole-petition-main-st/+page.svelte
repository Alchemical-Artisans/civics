<script lang="ts">
  import AddressMap from "$lib/AddressMap.svelte"
  import { Router } from "$lib/router"

  const MEETING = "city-council-2026-12-08"
  const ITEM = "national-grid-pole-petition-main-st"
</script>

<p>
  9.2. <u><strong>Doc 7-M</strong></u> - Petition from National Grid and Verizon, requesting a joint pole
  location for Main St WR#31383651
</p>

<hr />

<h2>Document # 7-M</h2>

<p>
  Petition from National Grid and Verizon, requesting a joint pole location for Main St WR#31383651
</p>

<p>
  <strong
    >IN CITY COUNCIL:
    <a href={Router.meetingItem("city-council-2026-11-17", ITEM)}>November 17, 2026</a></strong
  >
</p>

<p><strong>Hearing for December 8, 2026</strong></p>

<h2>Petition for Joint or Identical Pole Locations</h2>

<p>
  Main Street - National Grid to install 1 JO pole on Main Street beginning at a point approximately
  0 feet South of the centerline of the intersection of Sixth Avenue and continuing approximately
  100 feet in a South direction. National Grid is proposing to install JO pole # 28-50, between
  existing poles, P28 and P29, at 400 Main Street, Haverhill, MA.
</p>

<AddressMap address="400 Main Street, Haverhill, MA" lat={42.7843678} lon={-71.0792149} />

<hr />

<ul>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/document-7-m`)} target="_blank" rel="noopener">
      Document # 7-M<span class="sr-only">, PDF, one page, opens in a new tab</span>
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/letter`)} target="_blank" rel="noopener">
      Letter from Dave Johnson, National Grid, September 21, 2026<span class="sr-only">
        , PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/petition`)} target="_blank" rel="noopener">
      Petition for Joint or Identical Pole Locations, Main Street<span class="sr-only">
        , PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/sketch`)} target="_blank" rel="noopener">
      Petition plan, Main Street<span class="sr-only">, PDF, one page, opens in a new tab</span>
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/order`)} target="_blank" rel="noopener">
      Order for Joint or Identical Pole Locations, with certificate<span class="sr-only">
        , PDF, two pages, opens in a new tab</span
      >
    </a>
  </li>
</ul>
