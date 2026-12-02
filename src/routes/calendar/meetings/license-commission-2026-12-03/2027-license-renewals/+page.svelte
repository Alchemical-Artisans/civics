<script lang="ts">
  import {
    CARRY_IN,
    COMMON_VICTUALLER,
    ENTERTAINMENT_ONLY,
    LIQUOR_LICENSES,
    MOTOR_VEHICLE,
    type RenewalList,
  } from "./renewals"
</script>

{#snippet list(caption: string, table: RenewalList)}
  <table>
    <caption>{caption}</caption>
    <thead>
      <tr>
        {#each table.columns as column (column)}
          <th scope="col">{column}</th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each table.rows as row, i (i)}
        <tr>
          {#each row as value, j (j)}
            <td>{value}</td>
          {/each}
        </tr>
      {/each}
    </tbody>
    {#if table.total}
      <tfoot>
        <tr>
          <th scope="row">{table.total[0]}</th>
          {#each table.total.slice(1) as value, j (j)}
            <td>{value}</td>
          {/each}
        </tr>
      </tfoot>
    {/if}
  </table>
{/snippet}

<h2 id="entertainment">6. Entertainment Applications</h2>

<p>6.1 Approval of all 2027 Entertainment License Renewal applications upon compliance</p>

{@render list("ENTERTAINMENT ONLY (as of 11-24-26)", ENTERTAINMENT_ONLY)}

<h2 id="common-victualler">7. Common Victualler Applications</h2>

<p>7.1 Approval of all 2027 Common Victualler License Renewal applications upon compliance</p>

{@render list("COMMON VICTUALLER (as of 11-24-26)", COMMON_VICTUALLER)}

<h2 id="outdoor-dining">8. Outdoor Dining Applications</h2>

<p>8.1 Approval of all 2027 Outdoor Dining Permit Renewal applications upon compliance</p>

<h2 id="alcohol">9. Alcohol/ABCC Applications</h2>

<p>9.1 Approval of all 2027 Liquor License Renewal applications upon compliance</p>

{@render list("LIQUOR LICENSES (as of 11-24-26)", LIQUOR_LICENSES)}

<h2 id="motor-vehicle">10. Motor Vehicle Applications</h2>

<p>10.1 Approval of all 2027 Motor Vehicle License Renewal applications upon compliance</p>

{@render list("MOTOR VEHICLE DEALER/STORAGE LICENSES (as of 11-24-26)", MOTOR_VEHICLE)}

<h2 id="carry-in">11. Carry In License Applications</h2>

<p>11.1 Approval of all 2027 Carry In License Renewal applications upon compliance</p>

{@render list("CARRY-IN ALCOHOL (as of 11-24-26)", CARRY_IN)}
