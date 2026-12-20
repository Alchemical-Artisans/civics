<!--
  The city on one map: every ward and precinct, and a search that finds a place
  and says which ward and precinct it is in.

  The shapes are the same MassGIS lines the 2026 State Election draws, from
  `$lib/wards`, but this page is not about any election -- a precinct here
  selects itself and names its districts rather than opening a ballot.

  **The search is the reader's browser asking OpenStreetMap, not this site.**
  A prerendered site has no server to geocode with, and shipping an address
  index of the whole city would be megabytes for one query. Nominatim, the
  geocoder `AddressMap`'s coordinates were looked up against, answers a browser
  directly, the same way the map's tiles already come from OpenStreetMap. Its
  usage policy rules out search-as-you-type, so a query goes on submit and
  never per keystroke, and the browser's own `Referer` identifies the site.
  The query is bounded to the city's own box, so "City Hall" means
  Haverhill's.

  Without a script the form does nothing and the map is the static picture
  every `ShapeMap` is before it hydrates, so the search is hidden until it can
  work.
-->
<script lang="ts">
  import { onMount } from "svelte"
  import ShapeMap from "$lib/ShapeMap.svelte"
  import { boundsOf, type LonLat } from "$lib/map"
  import {
    PRECINCTS,
    PRECINCT_SOURCE,
    WARDS,
    precinctAt,
    precinctName,
    wardColour,
    type Precinct,
  } from "$lib/wards"

  const bounds = boundsOf(WARDS.map((w) => w.shape))
  const description =
    "Haverhill's seven wards and twenty-one precincts on one map, with a search for any address or place in the city."

  interface Place {
    name: string
    point: LonLat
  }

  let live = $state(false)
  onMount(() => (live = true))

  let query = $state("")
  let searching = $state(false)
  let error = $state("")
  let results = $state<Place[] | null>(null)
  let place = $state<Place | null>(null)
  /** The precinct the panel describes: the searched place's, or one clicked. */
  let chosen = $state<{ precinct: Precinct; subprecinct?: string } | null>(null)

  const search = async (event: SubmitEvent) => {
    event.preventDefault()
    const q = query.trim()
    if (!q || searching) return
    searching = true
    error = ""
    const [west, south, east, north] = bounds
    const params = new URLSearchParams({
      q,
      format: "jsonv2",
      limit: "5",
      bounded: "1",
      viewbox: `${west},${north},${east},${south}`,
    })
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/search?${params}`)
      if (!response.ok) throw new Error(String(response.status))
      const found = (await response.json()) as { display_name: string; lat: string; lon: string }[]
      // The query is bounded to the city's box, but a box is not the city:
      // its corners take in Methuen and Groveland, whose streets share names
      // with Haverhill's. Only a place inside the ward lines is kept.
      results = found
        .map((r): Place => ({ name: r.display_name, point: [+r.lon, +r.lat] }))
        .filter((r) => precinctAt(r.point))
      if (results.length) choose(results[0])
      else {
        place = null
        chosen = null
      }
    } catch {
      error = "The search could not reach OpenStreetMap. Try again in a moment."
      results = null
    } finally {
      searching = false
    }
  }

  const choose = (found: Place) => {
    place = found
    chosen = precinctAt(found.point)
  }
</script>

<svelte:head>
  <title>Map - Haverhill</title>
  <meta name="description" content={description} />
</svelte:head>

<div class="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 lg:h-[calc(100dvh-6rem)]">
  <h1 class="sr-only">Map of Haverhill's wards and precincts</h1>

  {#if live}
    <form class="flex flex-wrap gap-2" role="search" onsubmit={search}>
      <label class="sr-only" for="map-search">Search for an address or place in Haverhill</label>
      <input
        id="map-search"
        type="search"
        class="min-w-0 flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm"
        placeholder="Address or place, e.g. 4 Summer St"
        autocomplete="street-address"
        bind:value={query}
      />
      <button
        type="submit"
        class="cursor-pointer rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 disabled:opacity-50"
        disabled={searching}
      >
        {searching ? "Searching…" : "Search"}
      </button>
    </form>
  {/if}

  <div
    class="grid gap-4 lg:min-h-0 lg:flex-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)]"
  >
    <div class="h-[70dvh] lg:h-full">
      <ShapeMap
        title="Haverhill's seven wards and twenty-one precincts"
        {bounds}
        areas={PRECINCTS.map((p) => ({
          id: p.id,
          shape: p.shape,
          name: precinctName(p.id),
          onselect: () => {
            // The panel would otherwise go on naming the searched place over
            // a precinct it is not in.
            place = null
            chosen = { precinct: p }
          },
          fill: wardColour(p.ward),
          opacity: chosen?.precinct.id === p.id ? 0.6 : 0.35,
          label: p.id,
        }))}
        outlines={WARDS.map((w) => ({ shape: w.shape, name: `Ward ${w.ward}` }))}
        markers={place ? [{ lon: place.point[0], lat: place.point[1], name: place.name }] : []}
        focus={place?.point ?? null}
        width={1200}
        height={900}
        caption="Ward and precinct lines: {PRECINCT_SOURCE.name}."
      />
    </div>

    <aside class="text-sm lg:min-h-0 lg:overflow-y-auto" aria-live="polite">
      {#if error}
        <p class="text-red-700">{error}</p>
      {:else if results && !results.length}
        <p class="text-slate-600">Nothing in Haverhill matched that search.</p>
      {/if}

      {#if place}
        <p class="mb-3 text-slate-900">{place.name}</p>
      {/if}

      {#if chosen}
        {@const districts =
          chosen.precinct.subprecincts.find((s) => s.id === chosen?.subprecinct)?.districts ??
          chosen.precinct.districts}
        <h2 class="text-base font-semibold text-slate-900">
          Ward {chosen.precinct.ward}, Precinct {chosen.precinct.precinct}{chosen.subprecinct
            ? ` (${chosen.subprecinct})`
            : ""}
        </h2>
        <dl class="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
          <dt class="text-slate-500">Congress</dt>
          <dd>{districts.congress}</dd>
          <dt class="text-slate-500">Governor's Council</dt>
          <dd>{districts.council}</dd>
          <dt class="text-slate-500">State Senate</dt>
          <dd>{districts.senate}</dd>
          <dt class="text-slate-500">State House</dt>
          <dd>{districts.house}</dd>
        </dl>
      {/if}

      {#if results && results.length > 1}
        <h2 class="mt-4 text-sm font-semibold text-slate-900">Other matches</h2>
        <ul class="mt-1 space-y-1">
          {#each results as found, i (i)}
            {#if found !== place}
              <li>
                <button
                  type="button"
                  class="cursor-pointer text-left text-slate-600 underline decoration-slate-300 hover:text-slate-900"
                  onclick={() => choose(found)}
                >
                  {found.name}
                </button>
              </li>
            {/if}
          {/each}
        </ul>
      {/if}
    </aside>
  </div>
</div>
