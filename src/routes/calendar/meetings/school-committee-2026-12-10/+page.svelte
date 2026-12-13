<script lang="ts">
  import { agendaHref } from "$lib/projects"
  import { Router } from "$lib/router"

  /** This page's own directory name, which is the sitting's id. */
  const MEETING = "school-committee-2026-12-10"
</script>

<h2>1. Roll Call &ndash; Pledge of Allegiance.</h2>

<h2>2. Public Comment (In-person &amp; Remote).</h2>

<h2>3. Superintendent&rsquo;s Reports/Communications.</h2>

<ul>
  <li>
    <strong>A)</strong>
    <a href={Router.meetingItem(MEETING, "joint-hps-school-committee-student-forum-debrief")}>
      Joint HPS/School Committee Student Forum Debrief
    </a>
  </li>
  <li><strong>B)</strong> RIZE Grant Overview Presentation.</li>
  <li>
    <strong>C)</strong>
    <a href={Router.meetingItem(MEETING, "title-i-fall-parent-survey-results")}>
      Title I Fall Parent Survey Results
    </a>
  </li>
  <li>
    <strong>D)</strong>
    <a href={agendaHref(MEETING, "jg-whittier-school-building-project-update")}>
      JG Whittier School Building Project Update
    </a>
  </li>
</ul>

<h2>4) School Committee Reports/Communications.</h2>

<ul>
  <li>
    <strong>A)</strong>
    <a href={Router.meetingItem(MEETING, "report-on-financial-literacy-conference")}>
      Report on Financial Literacy Conference
    </a>
  </li>
  <li><strong>B)</strong> Dr. Grannemann: Year-end Comments from the Vice Chair.</li>
</ul>

<h2>5) Subcommittee Reports.</h2>

<h2>6) School Committee Community Announcements.</h2>

<h2>7) New Business.</h2>

<ul>
  <li>
    <strong>A)</strong>
    <a href={Router.meetingItem(MEETING, "warrant-number-ev020261211")}>
      Warrant Number EV020261211
    </a>
  </li>
  <li>
    <strong>B)</strong>
    <a href={Router.meetingItem(MEETING, "declare-items-surplus")}>Declare Items Surplus</a>
  </li>
</ul>

<h2>8) Items by Consensus.</h2>

<ul>
  <li>
    <strong>A)</strong>
    <a href={Router.meetingItem(MEETING, "hybrid-regular-meeting-minutes-november-19-2026")}>
      Hybrid Regular Meeting Minutes of November 19, 2026
    </a>
  </li>
  <li>
    <strong>B)</strong>
    <a href={Router.meetingItem(MEETING, "use-of-facilities")}>Use of Facilities</a>
  </li>
</ul>

<h2>9) Executive Session/Adjournment (<strong>City Hall, Council Chambers</strong>)</h2>

<p>
  following the School Committee meeting, the School Committee Subcommittee on Superintendent Goals
  and Contract will meet in executive session pursuant to M.G.L. c.30A Section 21 (a)(2) to discuss
  strategy in preparation for negotiations with nonunion personnel.
</p>
