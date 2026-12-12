<!--
  The temporary moratorium on battery energy storage systems, Doc. 21-L: a
  petition by request of the City Council to stop such systems for
  twenty-four months while the city plans for them, followed from the
  sitting that set its hearing.

  The page is the petition, as the clerk's cover sheet prints it, and the
  timeline. What was said each time is on the sittings' own pages.
-->
<script lang="ts">
  import ProjectTimeline from "$lib/ProjectTimeline.svelte"
  import ShareButton from "$lib/ShareButton.svelte"
  import ShareMeta from "$lib/ShareMeta.svelte"
  import { PROJECTS, type Project } from "$lib/projects"
  import { Router } from "$lib/router"

  let { data } = $props()

  const PROJECT = PROJECTS.find(
    (p) => p.slug === "battery-energy-storage-systems-moratorium",
  ) as Project
  const sharedUrl = Router.sharedProject(PROJECT.slug)
  const description = `Haverhill's City Council and the petition for a temporary moratorium on battery energy storage systems, and every sitting that has taken it up.`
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
    <!-- The petition as Doc # 21-L's cover sheet prints it, and § 7.9.2 of
         the ordinance it attaches. -->
    <section aria-labelledby="petition">
      <h2 id="petition">The petition</h2>
      <blockquote class="mt-3 border-l-4 border-slate-200 pl-4 text-slate-800">
        <p>
          Petition by request of the City Council to amend Chapter 255, Zoning, by adding a new
          section 7.9, Temporary Moratorium on Battery Energy Storage Systems
        </p>
        <p class="mt-2">
          For the reasons set forth above and notwithstanding any other provision of the Zoning
          Ordinance to the contrary, the City hereby adopts a temporary moratorium on the permits
          for and use of land for BESS. The moratorium shall be in effect for twenty-four (24)
          months following the effective date of this amendment. During the moratorium period, the
          City shall undertake a planning process to address the potential impacts of BESS and
          related uses and shall consider adopting new Zoning Ordinances to better address the
          impact and construction of same in the City.
        </p>
      </blockquote>
      <p class="mt-3 text-sm text-slate-600">
        Doc # 21-L, and &sect; 7.9.2 of the ordinance it attaches, as the
        <a
          class="text-sky-800 underline hover:text-slate-900"
          href={Router.meetingItem("city-council-2026-12-01", PROJECT.slug)}
          >City Council&rsquo;s packet of December 1, 2026</a
        > prints them.
      </p>
    </section>

    <ProjectTimeline project={PROJECT} today={data.today} />
  </div>
</div>
