<!--
  The Flock license plate readers, followed as the ordinance the Council asked
  for to govern them: the motion of 11 August 2026 that asked the City
  Solicitor for one, the Public Safety Committee's review of the Solicitor's
  ALPR draft, and the broader surveillance technology draft the committee
  requested in its place.

  The page is the motion that set the matter going and the timeline. What was
  said each time is on the sittings' own pages.
-->
<script lang="ts">
  import ProjectTimeline from "$lib/ProjectTimeline.svelte"
  import ShareButton from "$lib/ShareButton.svelte"
  import ShareMeta from "$lib/ShareMeta.svelte"
  import { PROJECTS, type Project } from "$lib/projects"
  import { Router } from "$lib/router"

  let { data } = $props()

  const PROJECT = PROJECTS.find((p) => p.slug === "surveillance-technology-ordinance") as Project
  const sharedUrl = Router.sharedProject(PROJECT.slug)
  const description = `Haverhill's City Council and the ordinance it asked for to govern the city's Flock license plate readers and other surveillance technology, and every sitting that has taken it up.`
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
    <!-- The motion as the Council's minutes of 11 August record it, with its
         vote, on item 5.1. -->
    <section aria-labelledby="motion">
      <h2 id="motion">The motion</h2>
      <blockquote class="mt-3 border-l-4 border-slate-200 pl-4 text-slate-800">
        <p>
          Motion by Councilor Lewandowski to send a letter to the City Solicitor to work with the
          Police to establish an ordinance to include guardrails for the use of Flock. Second Vice
          President Michitson
        </p>
        <p class="mt-2">PASSED &ndash; Yeas 11, Nays 0, Absent 0</p>
      </blockquote>
      <p class="mt-3 text-sm text-slate-600">
        From the minutes of the
        <a
          class="text-sky-800 underline hover:text-slate-900"
          href={Router.meetingItem("city-council-2026-08-11", "flock-cameras")}
          >City Council meeting of August 11, 2026</a
        >, item 5.1.
      </p>
    </section>

    <ProjectTimeline project={PROJECT} today={data.today} />
  </div>
</div>
