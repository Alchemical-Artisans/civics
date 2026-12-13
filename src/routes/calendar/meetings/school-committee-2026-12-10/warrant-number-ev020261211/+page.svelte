<script lang="ts">
  import { Router } from "$lib/router"
  import { LINES, TOTAL } from "./warrant"

  const MEETING = "school-committee-2026-12-10"
  const ITEM = "warrant-number-ev020261211"
</script>

<p>
  Superintendent&rsquo;s Recommendation for approval of Warrant Number EV020261211 totaling
  $2,182,901.16, as indicated in the agenda material.
</p>

<h2>
  CITY OF HAVERHILL<br />
  School Vendor Warrants<br />
  LEA/ Cafeteria / Grants
</h2>

<p><strong>Warrant Number: EV20261211</strong></p>

<p>
  To the City Auditor: The following names, bills and payrolls have been approved by the School
  Administration. We are requesting them to be placed on a warrant for payment. I hereby certify
  under penalty of perjury, and to the best of my ability, that the amounts as scheduled are true
  and correct and the services and/or materials herein represented have been received as required in
  accordance with contracts, and that all names, contracts and payrolls in the amounts as scheduled
  are school department charges.
</p>

<table>
  <tbody>
    <tr><th scope="row">LEA</th><td>$ 1,673,099.96</td></tr>
    <tr><th scope="row">Cafeteria</th><td>$ 14,941.68</td></tr>
    <tr><th scope="row">Grants</th><td>$ 484,501.88</td></tr>
    <tr><th scope="row">School Activities</th><td>$ 10,357.64</td></tr>
  </tbody>
  <tfoot>
    <tr><th scope="row">Total</th><td>$2,182,901.16</td></tr>
  </tfoot>
</table>

<p>Clancy Main</p>

<h3>
  <em>
    HAVERHILL PUBLIC SCHOOLS<br />
    SCHOOL COMMITTEE APPROVAL<br />
    OF VENDOR WARRANTS
  </em>
</h3>

<p>
  <strong>
    I hereby certify under penalty of perjury that the amounts as scheduled are true and correct and
    the services and/or materials herein represented have been received as required in accordance
    with contracts.
  </strong>
</p>

<table>
  <caption>HPS Warrant EV20261211</caption>
  <thead>
    <tr>
      <th scope="col">Vendor</th>
      <th scope="col">Total</th>
      <th scope="col">Account</th>
      <th scope="col">Detail</th>
    </tr>
  </thead>
  <tbody>
    {#each LINES as line, index (index)}
      <tr>
        <td>{line.vendor}</td>
        <td>{line.total}</td>
        <td>{line.account}</td>
        <td>{line.detail}</td>
      </tr>
    {/each}
  </tbody>
  <tfoot>
    <tr>
      <th scope="row">TOTAL</th>
      <td>{TOTAL}</td>
      <td></td>
      <td></td>
    </tr>
  </tfoot>
</table>

<hr />

<ul>
  <li>
    <a href={Router.excerpt(MEETING, ITEM)} target="_blank" rel="noopener">
      School Vendor Warrants cover sheet and HPS Warrant EV20261211<span class="sr-only">
        , PDF, twenty-two pages, opens in a new tab</span
      >
    </a>
  </li>
</ul>
