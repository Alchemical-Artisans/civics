<script lang="ts">
  import Diff from "$lib/Diff.svelte"
  import { Router } from "$lib/router"
  // The same order as 1 December's, which transcribes it mark for mark; one
  // copy, so the two diffs cannot disagree.
  import {
    HEADING,
    REDLINE,
  } from "../../city-council-2026-12-01/all-night-parking-ordinance/ordinance"

  const MEETING = "city-council-2026-12-15"
  const ITEM = "all-night-parking-ordinance"
  const EARLIER = "city-council-2026-12-01"
</script>

<p><u><strong>Doc 32-Y -</strong></u> Mayor Barrett submits the following order:</p>

<ul>
  <li>
    <strong>16.1.1.</strong> Order - Authorizing City Council to amend Chapter 240, Article V, &sect;
    240-24 (&ldquo;All- night parking&rdquo;) of the Code of the City of Haverhill
  </li>
</ul>

<p class="text-right"><strong><u>Filed December 2, 2026</u></strong></p>

<hr />

<h2>Document # 32-Y</h2>

<p>
  Order- Authorizing City Council to amend Chapter 240, Article V, &sect; 240-24 (&ldquo;All- night
  parking&rdquo;) of the Code of the City of Haverhill
</p>

<p>
  IN CITY COUNCIL: <a href={Router.meetingItem(EARLIER, ITEM)}>December 1, 2026</a>
</p>

<p>File 10 Days</p>

<p>10 Yeas, 0 Nays, 1 Absent</p>

<p>Attest: Kaitlin M. Wright Esposito, CMC<br />City Clerk</p>

<h2>{HEADING.chapter}, {HEADING.article}, {HEADING.title}</h2>

<Diff
  parts={[{ kind: "text", redline: REDLINE }]}
  name="{HEADING.chapter}, {HEADING.article}, {HEADING.title}"
  strikeThrough={{
    href: Router.excerpt(MEETING, `${ITEM}/marked-ordinance`),
    external: true,
  }}
/>

<hr />

<ul>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/cover-sheet`)} target="_blank" rel="noopener">
      Document # 32-Y, with the record of December 1, 2026<span class="sr-only">
        , PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/mayors-letter`)} target="_blank" rel="noopener">
      Letter from Mayor Melinda E. Barrett, November 25, 2026<span class="sr-only">
        , PDF, one page, opens in a new tab</span
      >
    </a>
    &ndash; <a href={Router.meetingItem(EARLIER, ITEM)}>transcribed as of December 1, 2026</a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/order`)} target="_blank" rel="noopener">
      An Order Relating to the Amendment of the All-Night Parking Ordinance<span class="sr-only">
        , PDF, three pages, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/marked-ordinance`)} target="_blank" rel="noopener">
      The same order with the changed word marked<span class="sr-only">
        , PDF, three pages, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/notice`)} target="_blank" rel="noopener">
      The order as set for publication by the North of Boston Media Group<span class="sr-only">
        , PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.meetingItem("city-council-2026-10-20", ITEM)}>
      The order this corrects, as the Council had it on October 20, 2026
    </a>
  </li>
</ul>
