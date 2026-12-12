<script lang="ts">
  import AddressMap from "$lib/AddressMap.svelte"
  import { Router } from "$lib/router"

  const MEETING = "city-council-2026-12-15"
  const ITEM = "national-grid-river-st"
</script>

<p>
  Petition from National Grid, requesting the installation of underground facilities for River St
  WR#31331963
</p>

<p class="text-right">
  <strong
    ><u><a href={Router.meeting("city-council-2027-01-26")}>Hearing for January 26, 2027</a></u
    ></strong
  >
</p>

<AddressMap address="427 River Street, Haverhill, MA" lat={42.7658738} lon={-71.0985938} />

<hr />

<ul>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/cover-letter`)} target="_blank" rel="noopener">
      Letter from Dave Johnson, Supervisor, Distribution Design, National Grid, October 29, 2026<span
        class="sr-only">, PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/petition`)} target="_blank" rel="noopener">
      Petition for Electric Conduit Location<span class="sr-only"
        >, PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/plan`)} target="_blank" rel="noopener">
      Underground petition plan, River Street<span class="sr-only"
        >, PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/order`)} target="_blank" rel="noopener">
      Order for Electric Conduit Location, with the clerk&rsquo;s certificate<span class="sr-only"
        >, PDF, two pages, opens in a new tab</span
      >
    </a>
  </li>
</ul>

<hr />

<h2>Petition for Electric Conduit Location</h2>

<p>
  Petition of the Massachusetts Electric Company d/b/a NATIONAL GRID<br />
  Of NORTH ANDOVER, MASSACHUSETTS<br />
  For Electric Conduit Location:
</p>

<p>To the City Council of Haverhill, Massachusetts</p>

<p>
  Respectfully represents the Massachusetts Electric Company d/b/a NATIONAL GRID of North Andover,
  Massachusetts, that it desires to construct a line of underground electric conduits, including the
  necessary sustaining and protecting fixtures, under and across the public way or ways hereinafter
  named.
</p>

<p>
  Wherefore it prays that after due notice and hearing as provided by law, it be granted permission
  to excavate the public highways and to run and maintain underground electric conduits, together
  with such sustaining and protecting fixtures as it may find necessary for the transmission of
  electricity, said underground conduits to be located substantially in accordance with the plan
  filed herewith marked &ndash; River Street - Haverhill, Massachusetts.
</p>

<p>The following are the streets and highways referred to:</p>

<p><strong>WR# 31331963</strong></p>

<p>
  River Street - National Grid to install undergroulnd facilities beginning at a point approximately
  68 feet West of the centerline of the intersection of Villa Street and River Street and continue
  approximately 15 feet in a North Direction. National Grid to install underground primary in
  customer installed 2-4" conduit from pole 40 to pad-1 located on 427 River Street, Haverhill, MA.
</p>

<p>Location approximately as shown on plan attached.</p>

<h2>Order for Electric Conduit Location</h2>

<p>Dated: October 29, 2026</p>

<p>ORDERED:</p>

<p>
  Notice having been given and public hearing held, as provided by law, that the Massachusetts
  Electric Company d/b/a NATIONAL GRID be and it is hereby granted permission to excavate the public
  highways and to run and maintain underground electric conduits, together with such sustaining and
  protecting fixtures as said company may deem necessary, in the public way or ways hereinafter
  referred to, and to make the necessary house connections along said extensions, as requested in
  petition with said company dated the 31st day of August, 2026.
</p>

<p>
  Said underground electric conduits shall be located substantially in accordance with the plan
  filed herewith marked &ndash; River Street - Haverhill, Massachusetts.
</p>

<p>
  The following are the public ways or part of ways along which the underground electric conduits
  above referred to may be laid:
</p>

<p><strong>WR# 31331963</strong></p>

<p>
  River Street - National Grid to install undergroulnd facilities beginning at a point approximately
  68 feet West of the centerline of the intersection of Villa Street and River Street and continue
  approximately 15 feet in a North Direction. National Grid to install underground primary in
  customer installed 2-4" conduit from pole 40 to pad-1 located on 427 River Street, Haverhill, MA.
</p>
