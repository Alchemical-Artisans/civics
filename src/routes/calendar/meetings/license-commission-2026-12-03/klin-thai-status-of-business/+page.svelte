<script lang="ts">
  import AddressMap from "$lib/AddressMap.svelte"
  import { Router } from "$lib/router"
</script>

<p>
  <strong>Patcharin Jeesom, Manager</strong><br />
  PPT Hospitality LLC<br />
  d/b/a Klin Thai Haverhill<br />
  56 Locust Street
</p>

<AddressMap address="56 Locust St, Haverhill, MA" lat={42.7757761} lon={-71.0842667} />

<p>-Item for Discussion: Status of Business</p>

<p>
  -Continued from
  <a href={Router.meetingItem("license-commission-2026-11-05", "klin-thai-status-of-business")}
    >November 5, 2026 meeting</a
  >
</p>
