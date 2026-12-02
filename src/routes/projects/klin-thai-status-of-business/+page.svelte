<!--
  Klin Thai Haverhill, as a project: a restaurant at 56 Locust Street holding
  its licences but not yet open, called before the License Commission on 3
  September 2026 to say why and continued sitting to sitting since.

  The page is the motion that set the matter going and the timeline. What the
  Commission heard each time is on the sittings' own pages, or will be once
  their minutes are published.
-->
<script lang="ts">
  import AddressMap from "$lib/AddressMap.svelte"
  import ProjectTimeline from "$lib/ProjectTimeline.svelte"
  import ShareButton from "$lib/ShareButton.svelte"
  import ShareMeta from "$lib/ShareMeta.svelte"
  import { PROJECTS, type Project } from "$lib/projects"
  import { Router } from "$lib/router"

  let { data } = $props()

  const PROJECT = PROJECTS.find((p) => p.slug === "klin-thai-status-of-business") as Project
  const sharedUrl = Router.sharedProject(PROJECT.slug)
  const description = `Haverhill's License Commission and Klin Thai Haverhill, 56 Locust Street: why the restaurant has not opened, and every sitting that has taken it up.`
</script>

<ShareMeta url={sharedUrl} title={PROJECT.title} {description} />

<svelte:head>
  <title>{PROJECT.title} - Haverhill</title>
  <meta name="description" content={description} />
</svelte:head>

<div class="mx-auto max-w-6xl px-4 py-8">
  <header class="mb-6 border-b border-slate-200 pb-6">
    <p class="text-sm text-slate-500">Project</p>
    <h1>{PROJECT.title}</h1>
    <div class="mt-2">
      <ShareButton url={sharedUrl} text={PROJECT.title} />
    </div>
  </header>

  <div class="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
    <!-- The motion as the minutes record it, item 12.3 on page 19. -->
    <section aria-labelledby="motion">
      <h2 id="motion">The motion</h2>
      <blockquote class="mt-3 border-l-4 border-slate-200 pl-4 text-slate-800">
        <p>
          <em>Motion:</em> Commissioner Driscoll motions to require Klin Thai Haverhill to notify the
          License Commission Clerk by no later than October 26, 2026 that construction has been completed,
          or else this matter shall be continued to the November 5, 2026 meeting.
        </p>
        <p class="mt-2"><em>Second:</em> Commissioner Koutoulas seconded.</p>
        <p class="mt-2"><em>Vote:</em> 3-0-0 vote unanimous, motion passed.</p>
      </blockquote>
      <p class="mt-3 text-sm text-slate-600">
        From the minutes of the
        <a
          class="text-sky-800 underline hover:text-slate-900"
          href={Router.meeting("license-commission-2026-09-03")}
          >License Commission meeting of September 3, 2026</a
        >, item 12.3.
      </p>

      <AddressMap address="56 Locust St, Haverhill, MA" lat={42.7757761} lon={-71.0842667} />
    </section>

    <ProjectTimeline project={PROJECT} today={data.today} />
  </div>
</div>
