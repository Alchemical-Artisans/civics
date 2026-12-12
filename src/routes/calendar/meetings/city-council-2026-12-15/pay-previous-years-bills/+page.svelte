<script lang="ts">
  import { Router } from "$lib/router"

  const MEETING = "city-council-2026-12-15"
  const ITEM = "pay-previous-years-bills"
</script>

<p>
  13.1. Order- Pay bills of the previous years and further authorize the payment from the current
  year departmental appropriations as listed:
</p>

<table>
  <thead>
    <tr>
      <th scope="col">Vendor</th>
      <th scope="col">Amount</th>
      <th scope="col">Account</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Delta Beckwith Elevator</td>
      <td>$706.26</td>
      <td>Citizen&rsquo;s Center</td>
    </tr>
    <tr>
      <td>Delta Beckwith Elevator</td>
      <td>$660.00</td>
      <td>Library</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <th scope="row"></th>
      <td>Total = 1,366.26</td>
      <td></td>
    </tr>
  </tfoot>
</table>

<hr />

<!-- The Mayor's letter lists the same two lines; it calls the first account
     "Citizens Center" where the agenda prints "Citizen's Center". The order
     itself prints the lines without the agenda's "Total =". The invoices
     behind it are in the city's file and not cut out here. -->

<h2>Letter from the Mayor</h2>

<p>RE: FY25 Bills</p>

<p>Attached, please find an order to pay bills from the previous fiscal year:</p>

<h2>Order</h2>

<p>
  That in accordance with General Laws, Chapter 44, Section 64, authorize the payment of bill(s) of
  the previous years and to further authorize the payment from current year departmental
  appropriations as listed below:
</p>

<hr />

<ul>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/mayors-letter`)} target="_blank" rel="noopener">
      Letter from Mayor Melinda E. Barrett, December 11, 2026, FY25 Bills<span class="sr-only">
        , PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/order`)} target="_blank" rel="noopener">
      Order to pay bills of the previous years<span class="sr-only">
        , PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
</ul>
