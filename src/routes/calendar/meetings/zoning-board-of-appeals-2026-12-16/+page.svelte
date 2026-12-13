<script lang="ts">
  import { agendaHref } from "$lib/projects"
  import { Router } from "$lib/router"

  /** This page's own directory name, which is the meeting's id. */
  const MEETING = "zoning-board-of-appeals-2026-12-16"
</script>

<h2>New Business:</h2>

<ul>
  <li>
    <a href={Router.meetingItem(MEETING, "102-haseltine-street-ellen-mcwhorter")}>
      102 Haseltine Street &ndash; Ellen McWhorter
    </a>
  </li>
  <li>
    <a href={Router.meetingItem(MEETING, "7-william-street-valtor-llc")}>
      7 William Street &ndash; VALTOR , LLC
    </a>
  </li>
  <li>
    <a href={agendaHref(MEETING, "421-east-broadway-maryam-salehi-ala")}>
      421 East Broadway &ndash; Maryam Salehi-Ala
    </a>
  </li>
  <li>
    <a href={Router.meetingItem(MEETING, "196-chadwick-road-ryan-turner")}>
      196 Chadwick Road &ndash; Ryan Turner
    </a>
  </li>
</ul>

<h2>Minutes:</h2>

<p>November 18, 2026</p>

<p>George Moriarty, Chair</p>
