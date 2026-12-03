<script lang="ts">
  import PermitRecord from "$lib/PermitRecord.svelte"
  import { Router } from "$lib/router"

  const MEETING = "city-council-2026-08-25"
  const ITEM = "pentucket-north-planned-development-district"
</script>

<p>
  <strong>Doc 21-G- <PermitRecord number="PDD-26-1" />;</strong> Attorney Russell Channen for client
  <em>Pentucket North Development, LLC</em> requests to amend Chapter 255 Zoning Ordinance and Zoning
  Map by creating a Special Permit Planned Development District in accordance with Section 8.5 of the
  Zoning Ordinance. Applicant, Pentucket North Development, LLC is requesting a special permit of a planned
  residential development on a portion of land owned by Cedardale, Inc, located off of Boston Road known
  as 931 Boston Road (Map 754 Block 2 Lot 21) to construct six duplex units and two single family units.
  The property is currently zoned Commercial Highway (CH)
</p>

<p class="text-center">
  <em>
    Related communication from Jacki Byerley, Planning Director, recommending hearing be continued
    to either October 20<sup>th</sup> or October 27<sup>th</sup> meeting
  </em>
</p>

<hr />

<ul>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/cover-sheet`)} target="_blank" rel="noopener">
      Document # 21-G<span class="sr-only">, PDF, one page, opens in a new tab</span>
    </a>
  </li>
  <li>
    <a
      href={Router.excerpt(MEETING, `${ITEM}/planning-director-email`)}
      target="_blank"
      rel="noopener"
    >
      Email from Jacki Byerley, Planning Director, August 18, 2026<span class="sr-only">
        , PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/application`)} target="_blank" rel="noopener">
      Planned Development District application, PDD-26-1<span class="sr-only">
        , PDF, three pages, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a
      href={Router.excerpt(MEETING, `${ITEM}/gazette-confirmation`)}
      target="_blank"
      rel="noopener"
    >
      Confirmation of the notice placed with the Haverhill Gazette<span class="sr-only">
        , PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/hearing-notice`)} target="_blank" rel="noopener">
      Public hearing notice as published, August 3, 2026<span class="sr-only">
        , PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
</ul>
