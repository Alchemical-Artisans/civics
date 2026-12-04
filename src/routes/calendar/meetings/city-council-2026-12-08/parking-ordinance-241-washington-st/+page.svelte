<script lang="ts">
  import AddressMap from "$lib/AddressMap.svelte"
  import PermitRecord from "$lib/PermitRecord.svelte"
  import { Router } from "$lib/router"

  const MEETING = "city-council-2026-12-08"
  const ITEM = "parking-ordinance-241-washington-st"
</script>

<p>
  14.2. Ordinance re: Vehicles and Traffic; Amend Ch 240, be further amended by ADDING the following
  in &sect; 240-85 schedule B; Parking Restrictions and Prohibitions:
</p>

<table>
  <thead>
    <tr>
      <th scope="col">LOCATION</th>
      <th scope="col">NO PARKING</th>
      <th scope="col">HOURS/ DAYS</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>241 Washington St</td>
      <td>(Except for 1 24- Hours Handicap Parking space)</td>
      <td>24 hours</td>
    </tr>
  </tbody>
</table>

<p class="text-right"><strong><u>FILE 10 DAYS</u></strong></p>

<AddressMap address="241 Washington Street, Haverhill, MA" lat={42.7718565} lon={-71.0891927} />

<hr />

<h2>Memo from Lisa E. DeMeo, P.E., City Engineer, December 1, 2026</h2>

<p>
  <strong>MEMO TO:</strong> CITY COUNCIL PRESIDENT TIMOTHY JORDAN AND MEMBERS OF THE CITY COUNCIL
</p>

<p>
  Subject: <em
    >Washington Street #241 &ndash; <PermitRecord number="HPS-26-24" /> - Add Handicap Parking</em
  >
</p>

<p>As requested, attached is the subject Ordinance to add handicap parking.</p>

<p>Please contact me if you have any questions.</p>

<p>Sincerely,<br />Lisa E. DeMeo, P.E.<br />City Engineer</p>

<h2>An Ordinance Relating to Vehicles and Traffic</h2>

<p>
  <strong
    >BE IT ORDAINED by the City Council of the City of Haverhill that the Code of the City of
    Haverhill, Chapter 240, &sect;85, Schedule B: Parking Restrictions and Prohibitions, as amended,
    is hereby further amended by ADDING the following:</strong
  >
</p>

<table>
  <tbody>
    <tr>
      <td><strong>Washington Street:<br />In front of #241</strong></td>
      <td><strong>No Parking<br />(except for 1 24-hour<br />handicap parking space)</strong></td>
      <td><strong>24 hours</strong></td>
    </tr>
  </tbody>
</table>

<hr />

<ul>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/city-engineers-memo`)} target="_blank" rel="noopener">
      Memo from Lisa E. DeMeo, P.E., City Engineer, December 1, 2026<span class="sr-only"
        >, PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/ordinance`)} target="_blank" rel="noopener">
      An Ordinance Relating to Vehicles and Traffic<span class="sr-only"
        >, PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/notice-confirmation`)} target="_blank" rel="noopener">
      Confirmation of the notice placed with the Haverhill Gazette<span class="sr-only"
        >, PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
</ul>
