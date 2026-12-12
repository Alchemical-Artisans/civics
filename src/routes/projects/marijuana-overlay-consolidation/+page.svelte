<!--
  The consolidation of the Medical Marijuana Overlay District and the Licensed
  Marijuana Establishment Overlay Zone into one Marijuana Overlay District,
  followed from the councilors' proposal of 22 September 2026.

  The page is the proposal that set the matter going and the timeline. What
  was said each time is on the sittings' own pages.
-->
<script lang="ts">
  import ProjectTimeline from "$lib/ProjectTimeline.svelte"
  import ShareButton from "$lib/ShareButton.svelte"
  import ShareMeta from "$lib/ShareMeta.svelte"
  import { PROJECTS, type Project } from "$lib/projects"
  import { Router } from "$lib/router"

  let { data } = $props()

  const PROJECT = PROJECTS.find((p) => p.slug === "marijuana-overlay-consolidation") as Project
  const sharedUrl = Router.sharedProject(PROJECT.slug)
  const description = `Haverhill's City Council and the consolidation of the city's two marijuana overlay districts into one, and every sitting that has taken it up.`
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
    <!-- The proposal as item 15.1 of the agenda of 22 September prints it. -->
    <section aria-labelledby="proposal">
      <h2 id="proposal">The proposal</h2>
      <blockquote class="mt-3 border-l-4 border-slate-200 pl-4 text-slate-800">
        <p>
          Per the 2026 State Cannabis Reform Law (H. 5350), Councilors Diodati, Ferreira and LePage
          propose a zoning amendment be drafted to consolidate the city&rsquo;s existing Medical
          Marijuana Overlay District (MMOD) and Licensed Marijuana Establishment Overlay Zone
          (LMEOZ) be drafted and sent to the Council&rsquo;s next Planning and Development
          subcommittee meeting for discussion and recommendation to Council
        </p>
      </blockquote>
      <p class="mt-3 text-sm text-slate-600">
        From the
        <a
          class="text-sky-800 underline hover:text-slate-900"
          href={Router.meetingItem("city-council-2026-09-22", PROJECT.slug)}
          >City Council agenda of September 22, 2026</a
        >, item 15.1.
      </p>
    </section>

    <ProjectTimeline project={PROJECT} today={data.today} />
  </div>
</div>
