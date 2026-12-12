<script lang="ts">
  import { Router } from "$lib/router"

  const MEETING = "city-council-2026-12-15"
  const ITEM = "flock-cameras"
</script>

<p>
  15.1. Councilor Ferreira requests an update on the cancellation of the Flock contract and proposes
  a council vote to cover the cameras and discontinue use until they are removed by Flock Safety
  Group
</p>

<hr />

<h2>Letter from Councilor Ferreira</h2>

<p>December 11, 2026</p>

<p>TO: President and Members of the City Council</p>

<p>
  Councilor Ferreira requests an update on the cancellation of the Flock contract and proposes a
  council vote to cover the cameras and discontinue use until they are removed by Flock Safety
  Group.
</p>

<p>Councilor Devan Ferreira</p>

<hr />

<ul>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/letter`)} target="_blank" rel="noopener">
      Letter from Councilor Devan Ferreira, December 11, 2026<span class="sr-only">
        , PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.meetingItem("city-council-2026-12-08", "surveillance-technology-ordinance")}>
      Surveillance Technology Ordinance, City Council, December 8, 2026
    </a>
  </li>
  <li>
    <a href={Router.meetingItem("city-council-2026-12-01", ITEM)}>City Council, December 1, 2026</a>
  </li>
  <li>
    <a href={Router.meetingItem("public-health-safety-works-committee-2026-11-12", ITEM)}>
      Public Health, Safety &amp; Works Committee, November 12, 2026
    </a>
  </li>
  <li>
    <a href={Router.meetingItem("city-council-2026-08-11", ITEM)}>City Council, August 11, 2026</a>
  </li>
  <li><a href={Router.alpr()}>Haverhill&rsquo;s license plate readers</a></li>
</ul>
