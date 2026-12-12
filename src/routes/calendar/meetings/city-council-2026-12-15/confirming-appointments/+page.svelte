<script lang="ts">
  import { Router } from "$lib/router"

  const MEETING = "city-council-2026-12-15"
  const ITEM = "confirming-appointments"
</script>

<p><strong>Confirming Appointments</strong>:</p>

<ul>
  <li>
    <strong>11.1.1.</strong> Haverhill Cultural Commission (reappointments), expires December 31,
    2027
    <p>
      McKenna Jennings, 43 Orange St<br />
      Maria Elena Arata, 9 Clinton Street
    </p>
  </li>
</ul>

<hr />

<!-- The agenda calls the body the Haverhill Cultural Commission and the
     Mayor's letter the Haverhill Cultural Council; each is left as its
     document prints it. -->

<h2>Letter from Mayor Melinda E. Barrett, December 11, 2026</h2>

<p>RE: Haverhill Cultural Council Reappointments</p>

<p>I hereby appoint the following members to Haverhill Cultural Council:</p>

<p>
  McKenna Jennings, 43 Orange Street, Haverhill<br />
  Maria Elena Arata, 9 Clinton Street, Haverhill
</p>

<p>
  These are confirming appointments which take effect upon confirmation and expire on December 31,
  2027.
</p>

<p>I recommend approval.</p>

<p>cc: John Hasan, Chair, Haverhill Cultural Council</p>

<hr />

<ul>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/mayors-letter`)} target="_blank" rel="noopener">
      Letter from Mayor Melinda E. Barrett, December 11, 2026<span class="sr-only">
        , PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
</ul>
