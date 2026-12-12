<script lang="ts">
  import AddressMap from "$lib/AddressMap.svelte"
  import AddToCalendar from "$lib/AddToCalendar.svelte"
  import type { CalendarEvent } from "$lib/ics"
  import { Router } from "$lib/router"

  const MEETING = "city-council-2026-12-15"
  const ITEM = "girls-basketball-coach"

  // The hour and the place are the agenda's: 6 pm, at HHS. The length is
  // not stated, so the event runs the default two hours.
  const event: CalendarEvent = {
    uid: `${MEETING}-${ITEM}@haverhill.alchemicalartisans.com`,
    title: "Haverhill High School Girls' Basketball versus Lawrence",
    start: "20261218T180000",
    end: "20261218T200000",
    allDay: false,
    location: "Haverhill High School, Haverhill, MA",
    description:
      "Councilor Lewandowski and President Jordan to introduce Kate Abromovitch, the new Haverhill High School Girls' Basketball coach, who will invite the Haverhill community to attend the team's game on Friday, December 18th versus Lawrence at HHS at 6 pm",
    url: Router.absolute(`/calendar/meetings/${MEETING}/${ITEM}`),
  }
</script>

<p>
  6.3.Councilor Lewandowski and President Jordan to introduce Kate Abromovitch, the new Haverhill
  High School Girls' Basketball coach, who will invite the Haverhill community to attend the team's
  game on Friday, December 18th versus Lawrence at HHS at 6 pm
</p>

<div class="not-prose my-4">
  <AddToCalendar {event} filename="girls-basketball-2026-12-18" />
</div>

<AddressMap
  address="Haverhill High School, 137 Monument St, Haverhill, MA"
  lat={42.7851758}
  lon={-71.1063061}
/>

<hr />

<h2>Letter from President Jordan and Councilor Lewandowski</h2>

<p>December 11, 2026</p>

<p>TO: President and Members of the City Council</p>

<p>
  Councilor Lewandowski and President Jordan to introduce Kate Abromovitch, the new Haverhill HIgh
  School Girls' Basketball coach, who will invite the Haverhill community to attend the team's game
  on Friday, December 18th versus Lawrence at HHS at 6 pm.
</p>

<p>President Timothy J. Jordan<br />Councilor Melissa J. Lewandowski</p>

<hr />

<ul>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/letter`)} target="_blank" rel="noopener">
      Letter from President Timothy J. Jordan and Councilor Melissa J. Lewandowski, December 11,
      2026<span class="sr-only">, PDF, one page, opens in a new tab</span>
    </a>
  </li>
</ul>
