<script lang="ts">
  import AddressMap from "$lib/AddressMap.svelte"
  import PermitRecord from "$lib/PermitRecord.svelte"
  import { Router } from "$lib/router"

  const MEETING = "city-council-2026-12-15"
  const ITEM = "403-amesbury-rd-special-permit"
</script>

<p>
  <u><strong><PermitRecord number="CCSP-26-8" /></strong></u> &ndash; Attorney Donald Borenstein and Hannigan
  Engineering, Inc for applicant, Kayrouz Petroleum, LLC request a special permit for the construction
  of a new canopy structure for diesel fuel at an existing fuel service station located at 403 Amesbury
  Rd, located within the Commercial Highway (CH) Zone
</p>

<p class="text-right">
  <strong
    ><u><a href={Router.meeting("city-council-2027-01-26")}>Hearing for January 26, 2027</a></u
    ></strong
  >
</p>

<AddressMap address="403 Amesbury Rd, Haverhill, MA" lat={42.804697} lon={-71.049905} />

<hr />

<ul>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/application`)} target="_blank" rel="noopener">
      City Council Special Permit, CCSP-26-8, submitted on November 11, 2026<span class="sr-only">
        , PDF, three pages, opens in a new tab</span
      >
    </a>
  </li>
</ul>
