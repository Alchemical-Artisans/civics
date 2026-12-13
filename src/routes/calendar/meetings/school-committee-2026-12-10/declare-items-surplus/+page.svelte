<script lang="ts">
  import { Router } from "$lib/router"
  import { DEVICES, TOTAL } from "./technology"

  const MEETING = "school-committee-2026-12-10"
  const ITEM = "declare-items-surplus"

  /** `Router.excerpt`'s second argument for one document in this item's packet. */
  const excerpt = (document: string) => Router.excerpt(MEETING, `${ITEM}/${document}`)
</script>

<p>
  Superintendent&rsquo;s Recommendation to declare items surplus and dispose of in accordance with
  city ordinances as indicated in the agenda material.
</p>

<h2>Surplus Form</h2>

<p>SCHOOL: Consentino &mdash;Music room</p>

<table>
  <thead>
    <tr>
      <th scope="col">Item/Description</th>
      <th scope="col">#of Items</th>
      <th scope="col">Reason for Surplus</th>
    </tr>
  </thead>
  <tbody>
    <tr
      ><td>metal cart w/cables, mixer</td><td>3</td><td>cables; mixer obselete; cart not needed</td
      ></tr
    >
    <tr><td>speaker stands</td><td>2</td><td>not used; incompatible w/current equip</td></tr>
    <tr><td>Harbinger speakers</td><td>2</td><td>not compatible w/current equipment</td></tr>
    <tr><td>Mixer amplifiers</td><td>2</td><td>obselete</td></tr>
    <tr><td>Peavey speakers</td><td>2</td><td>not working; not worth repair</td></tr>
    <tr><td>Performance series speakers</td><td>2</td><td>obselete</td></tr>
    <tr><td>Boxes of broken wires</td><td>2</td><td>not functional</td></tr>
    <tr><td>Guitar cases</td><td>3</td><td>unusable (broken)</td></tr>
    <tr><td>conga drum stand</td><td>1</td><td>not usable</td></tr>
  </tbody>
</table>

<p>
  Curriculum Supervisor<br />
  K-12 Fine &amp; Performing Arts
</p>

<table>
  <caption>Technology</caption>
  <thead>
    <tr>
      <th scope="col">Category</th>
      <th scope="col">Make</th>
      <th scope="col">Model</th>
      <th scope="col">Total Qty</th>
      <th scope="col">Notes (condition / serial numbers)</th>
    </tr>
  </thead>
  <tbody>
    {#each DEVICES as device, index (index)}
      <tr>
        <td>{device.category}</td>
        <td>{device.make}</td>
        <td>{device.model}</td>
        <td>{device.quantity}</td>
        <td>{device.condition}<br />{device.detail}</td>
      </tr>
    {/each}
  </tbody>
  <tfoot>
    <tr>
      <td></td>
      <td></td>
      <th scope="row">TOTAL</th>
      <td>{TOTAL}</td>
      <td></td>
    </tr>
  </tfoot>
</table>

<hr />

<ul>
  <li>
    <a href={excerpt("consentino-music-room")} target="_blank" rel="noopener">
      Surplus Form, Consentino Music room, with photographs<span class="sr-only">
        , PDF, sixteen pages, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={excerpt("technology")} target="_blank" rel="noopener">
      Technology surplus list<span class="sr-only">, PDF, four pages, opens in a new tab</span>
    </a>
  </li>
</ul>
