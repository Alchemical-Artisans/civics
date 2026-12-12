<script lang="ts">
  import { Router } from "$lib/router"

  const MEETING = "city-council-2026-12-15"
  const ITEM = "marijuana-overlay-consolidation"
</script>

<p>
  <em>Planning Director</em>, Jacki Byerley, requests a hearing for the following Zoning Amendment -
  <u>Amend Chapter 255 Zoning Ordinance and Zoning Map</u> &ndash; Consolidation of Section 9.4 Medical
  Marijuana Overlay District and Section 9.7 Licensed Marijuana Established Overlay Zone into one new
  Section 9.4 and overlay district to be known as the Marijuana Overlay District as shown on the Marijuana
  Overlay District map dated December 13, 2026 with additional updates to conform with current laws and
  regulations, on file with the City Clerk
</p>

<p class="text-right">
  <strong
    ><u><a href={Router.meeting("city-council-2027-01-26")}>Hearing for January 26, 2027</a></u
    ></strong
  >
</p>

<hr />

<!-- The packet carries the ordinance twice: the current Sections 9.4 and 9.7
     with the changes marked (struck through and added in bold underline), and
     the new Section 9.4 as it would read. Neither is transcribed or drawn as a
     diff here yet; both are linked. -->

<ul>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/map`)} target="_blank" rel="noopener">
      City of Haverhill, Marijuana Overlay District with Street Index, 2027<span class="sr-only">
        , PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/marked-ordinance`)} target="_blank" rel="noopener">
      An Ordinance Relating to Amending Chapter 255 Zoning, Sections 9.4 and 9.7, with the changes
      marked<span class="sr-only">, PDF, thirteen pages, opens in a new tab</span>
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/ordinance`)} target="_blank" rel="noopener">
      An Ordinance Relating to Amending Chapter 255 Zoning, as it would read<span class="sr-only">
        , PDF, seven pages, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.meetingItem("city-council-2026-09-22", ITEM)}
      >City Council, September 22, 2026</a
    >
  </li>
  <li>
    <a href={Router.meetingItem("planning-and-development-committee-2026-11-09", ITEM)}>
      Planning and Development Committee, November 9, 2026
    </a>
  </li>
</ul>
