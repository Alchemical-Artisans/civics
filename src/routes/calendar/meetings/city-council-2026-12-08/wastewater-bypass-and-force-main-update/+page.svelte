<script lang="ts">
  import { Router } from "$lib/router"

  const MEETING = "city-council-2026-12-08"
  const ITEM = "wastewater-bypass-and-force-main-update"
</script>

<!-- "the June 2026 force-main failure" links the Water/Wastewater Director's
     report of 14 July, whose minutes describe the failure and the temporary
     bypass this item asks after. -->
<p>
  15.3. Vice President Michitson requests an update on the temporary wastewater bypass system
  installed following the
  <a href={Router.meetingItem("city-council-2026-07-14", "force-main-sewer-break-update")}
    >June 2026 force-main failure</a
  >, including its reliability, operating costs, and anticipated duration as well as the status,
  cost, and completion schedule for the permanent force-main replacement and pumping station
  improvements
</p>

<hr />

<h2>Letter from Vice President John A. Michitson, December 4, 2026</h2>

<p>TO: President and Members of the City Council</p>

<p>
  Councilor Michitson requests an update on the temporary wastewater bypass system installed
  following the June 2026 force-main failure, including its reliability, operating costs, and
  anticipated duration as well as the status, cost, and completion schedule for the permanent
  force-main replacement and pumping station improvements.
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
    <a href={Router.meetingItem("city-council-2026-06-30", "sewer-emergency-declaration")}>
      Declaration of Emergency, 42&rdquo; Sewer Force Main, City Council, June 30, 2026
    </a>
  </li>
  <li>
    <a href={Router.meetingItem("city-council-2026-07-14", "force-main-sewer-break-update")}>
      42-Inch Force Main Sewer Break Update, City Council, July 14, 2026
    </a>
  </li>
</ul>
