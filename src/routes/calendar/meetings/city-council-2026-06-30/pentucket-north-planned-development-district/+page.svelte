<script lang="ts">
  import PermitRecord from "$lib/PermitRecord.svelte"
  import { Router } from "$lib/router"

  const MEETING = "city-council-2026-06-30"
  const ITEM = "pentucket-north-planned-development-district"
</script>

<p>
  <strong><PermitRecord number="PDD-26-1" />;</strong> Attorney Russell Channen for client
  <em>Pentucket North Development, LLC</em> requests to amend Chapter 255 Zoning Ordinance and Zoning
  Map by creating a Special Permit Planned Development District in accordance with Section 8.5 of the
  Zoning Ordinance. Applicant, Pentucket North Development, LLC is requesting a special permit of a planned
  residential development on a portion of land owned by Cedardale, Inc, located off of Boston Road known
  as 931 Boston Road (Map 754 Block 2 Lot 21) to construct six duplex units and two single family units.
  The property is currently zoned Commercial Highway (CH)
</p>

<p class="text-right">
  <strong><em>Refer to Planning Board &amp; Council hearing for August 25, 2026</em></strong>
</p>

<h2>Minutes</h2>

<p>
  MOTION BY VICE PRESIDENT MICHITSON, SECOND BY COUNCILOR SULLIVAN<br />
  PASSED YEAS 11, NAYS 0, ABSENT 0
</p>

<hr />

<ul>
  <li>
    <a href={Router.excerpt(MEETING, ITEM)} target="_blank" rel="noopener">
      City Council Planned Development District application, PDD-26-1<span class="sr-only"
        >, PDF, three pages, opens in a new tab</span
      >
    </a>
  </li>
</ul>
