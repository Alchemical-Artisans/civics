<script lang="ts">
  // The rainfall chart's months are aggregated in `+page.server.ts`: the
  // three station files behind them run to megabytes, and a server load is
  // what keeps them out of this page's own bundle.
  import KenozaLevelChart from "$lib/KenozaLevelChart.svelte"
  import PopulationChart from "$lib/PopulationChart.svelte"
  import RainfallChart from "$lib/RainfallChart.svelte"
  import ReservoirLevelChart from "$lib/ReservoirLevelChart.svelte"
  import ShareButton from "$lib/ShareButton.svelte"
  import ShareMeta from "$lib/ShareMeta.svelte"
  import TableOfContents from "$lib/TableOfContents.svelte"
  import UpdateNotice from "$lib/UpdateNotice.svelte"
  import VersionMenu from "$lib/VersionMenu.svelte"
  import WaterUsageChart from "$lib/WaterUsageChart.svelte"
  import { formatLongDate } from "$lib/calendar"
  import { POPULATION } from "$lib/population"
  import { WATER_USAGE } from "$lib/water-usage"
  import { Router } from "$lib/router"
  import { qrPath } from "$lib/qr"
  import ShapeMap from "$lib/ShapeMap.svelte"
  import type { Shape } from "$lib/map"
  import { COUNT_WORD, supplyAreas } from "$lib/water-supply-map"
  import waterBodies from "$lib/data/water-bodies.json"
  import { EXISTING, INTO_MILLVALE, PROPOSED, PUMP_STATION, WELL_SITE } from "./water-supply-plan"
  import Heading from "./Heading.svelte"
  import Link from "./Link.svelte"
  import References from "./References.svelte"

  let { data } = $props()

  // The page's public address and the words a share goes with. Shared the
  // way a project page is: the card a link unfurls as is `ShareMeta`'s, and
  // the posted link is the same address. The title is the one `<svelte:head>`
  // sets below, so a card and a tab cannot name the page differently.
  const TITLE = "A Comprehensive Guide to Haverhill's Drought"
  // The Merrimack River radial collector well DEIR, which reached the site by
  // public records request and is published nowhere online -- our copy in the
  // bucket is the only one a reader can check the history against.
  const DEIR = Router.storedReference("merrimack-river-radial-collector-well-deir-eea-15773.pdf")
  // The studies the DEIR summarises, each cut out of its Appendix D, so the
  // history links the study rather than the summary of it. Spelled out in
  // full, because the page history reads these constants off the source.
  const STUDY_1971 = Router.storedReference(
    "radial-collector-well-deir/appendix-d-1-improvements-to-haverhill-water-system-1971.pdf",
  )
  const STUDY_1987 = Router.storedReference(
    "radial-collector-well-deir/appendix-d-2-recommended-priorities-for-water-supply-and-distribution-improvements-1987.pdf",
  )
  const STUDY_1996 = Router.storedReference(
    "radial-collector-well-deir/appendix-d-3-water-distribution-system-capital-improvements-program-1996.pdf",
  )
  const STUDY_2000 = Router.storedReference(
    "radial-collector-well-deir/appendix-d-4-feasibility-of-reactivation-johnsons-pond-versus-merrimack-river-intake-2000.pdf",
  )
  const STUDY_2010 = Router.storedReference(
    "radial-collector-well-deir/appendix-d-5-comprehensive-water-system-master-plan-2010.pdf",
  )
  const STUDY_2011 = Router.storedReference(
    "radial-collector-well-deir/appendix-d-6-water-supply-committees-report-2011.pdf",
  )
  // MassDEP's emergency declaration and order of 18 November 2026, with its
  // cover letter. The city hosts it on its CDN, but a copy of ours means the
  // two paragraphs resting on it do not depend on the city keeping it there.
  /**
   * Kenoza and Millvale, the two lakes the Water Supply Plan's pipes join.
   * Only Kenoza is labelled: Millvale is small at this scale and its name
   * landed on the pump station's, so it names itself on hover instead.
   */
  const planLakes = waterBodies.bodies
    .filter((b) => b.name === "KENOZA LAKE" || b.name === "MILLVALE RES.")
    .map((b) => ({
      id: b.name,
      shape: b.shape as Shape,
      name: b.name === "KENOZA LAKE" ? "Kenoza Lake" : "Millvale Reservoir",
      label: b.name === "KENOZA LAKE" ? "Kenoza Lake" : undefined,
      fill: "#0284c7",
      opacity: 0.45,
    }))

  const EMERGENCY_ORDER = Router.reference("haverhill-3128000-uao-edec-wma-2026-11-18.pdf")
  const sharedUrl = Router.absolute("/issues/drought")
  const description =
    "An in-depth evidence based guide to the drought in Haverhill, assembling all information available to the public in one place. Understand why it's happening, what factors led to the drought, and what the city is doing to deal with the issue."
  // Structured data for search engines, the same facts the tab and the card
  // carry. The two dates are the page's own "Published" and "Updated" lines,
  // both from the page history (`npm run drought:snapshot`, `scripts/snapshot-issue.mjs`).
  const structuredData = $derived(
    JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: TITLE,
      description,
      url: sharedUrl,
      mainEntityOfPage: sharedUrl,
      datePublished: data.published,
      dateModified: data.updated,
      about: "Drought in Haverhill, Massachusetts",
      publisher: { "@type": "Organization", name: "Haverhill Meeting Calendar" },
    }).replace(/</g, "\\u003c"),
  )
  // The closing tag is split so the parser does not end this script block on it.
  const structuredScript = $derived(
    `<script type="application/ld+json">${structuredData}</` + `script>`,
  )
  // For the printed page only: paper cannot be clicked, so the address goes
  // on it as text and as a code, built from the same URL as the share panel's.
  const code = qrPath(sharedUrl)

  // The waters Haverhill's public system draws from, and the land that drains
  // to each. See scripts/lib/water-bodies.mjs for where the supply list, the
  // shorelines and the watersheds each come from, and for why the list is the
  // Water Department's own three rather than MassDEP's four.
  //
</script>

<!-- The page had none, so the tab, the bookmark and the first thing a screen
     reader says on load were all the bare URL. "Drought" alone is the
     heading's word and says nothing about whose drought; the title is the
     one piece of this page that is read with no page around it. -->
<ShareMeta url={sharedUrl} title={TITLE} {description} />

<svelte:head>
  <title>{TITLE}</title>
  <!-- Fixed values of ours with `<` escaped, never reader input. -->
  <!-- eslint-disable-next-line svelte/no-at-html-tags -->
  {@html structuredScript}
</svelte:head>

<h1>Haverhill Drought</h1>

<!-- The day this build ran, in the city. The layout's server load gives it,
     so the served page and a reader's own clock cannot disagree about it. -->
<p class="m-0 mt-1 flex flex-wrap items-baseline gap-x-2 text-sm text-slate-600">
  <span class="font-semibold text-slate-700">Published</span>
  <span>{formatLongDate(data.published)}</span>
  {#if data.updated !== data.published}
    <span aria-hidden="true">·</span>
    <span class="font-semibold text-slate-700">Updated</span>
    <span>{formatLongDate(data.updated)}</span>
  {/if}
  <span aria-hidden="true">·</span>
  <span>Prepared by Colin Williams</span>
  <span aria-hidden="true">·</span>
  <VersionMenu issue={data.issue} versions={data.versions} label="History" />
</p>

<UpdateNotice issue={data.issue} versions={data.versions} />

<div class="mt-2 print:hidden">
  <ShareButton url={sharedUrl} text={TITLE} />
</div>

<!-- Printed pages only: the QR code and address, on the first page where a
     reader holding the paper can use them. -->
<div class="hidden items-center gap-3 print:mt-2 print:flex">
  <svg
    viewBox="0 0 {code.size} {code.size}"
    class="h-24 w-24 shrink-0"
    role="img"
    aria-label="QR code for {sharedUrl}"
    shape-rendering="crispEdges"
  >
    <path d={code.d} fill="#000" />
  </svg>
  <p class="m-0 text-sm break-all">{sharedUrl}</p>
</div>

<p>
  In September, Haverhill's water supply <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-september-15-2026"
    >entered the status Critical Drought (timestamp 29:17)</Link
  >
  (<Link
    href="https://media-001-us.cdn.govstack.com/haverhillma-003-us/media/evpcyauo/26-sept-15-drought-emergency-powerpoint.pptx"
    >slide 13</Link
  >) and Kenoza Lake is currently at the
  <Link
    href="https://www.haverhillma.gov/living-here/waterwastewater-services/water-supply-emergency-current-status-projects/frequently-asked-questions#23.Howlowarethereservoirs%3F"
    >lowest level on record</Link
  >. This page provides a summary of information that's been shared and an analysis of concerns that
  have been raised to make it easier for people to understand what's going on.
</p>

<p>
  This site is not affiliated with the city of Haverhill and nothing here should be regarded as an
  official statement by the city. Several people, including members of the city, were consulted in
  the development of this page; any information they provided that isn't publicly available has been
  made available where it is relevant.
</p>

<p>
  Haverhill defines a drought based on the <Link href="https://ecode360.com/52046353"
    >level of Kenoza Lake</Link
  >. If we receive no rain,
  <Link
    href="https://www.haverhillma.gov/living-here/waterwastewater-services/water-supply-emergency-current-status-projects"
    >current projections</Link
  > estimate the city will run out of water in about four months. As a result, the city is taking drastic
  steps to avoid running out of water entirely.
</p>

<!-- Read off the headings below at build time; see `$lib/contents`. A
     closed toggle here, where the window is too narrow for the layout's
     sidebar; from `xl` up the sidebar is the contents and this goes. -->
<TableOfContents entries={data.contents} variant="inline" class="xl:hidden print:hidden" />

<Heading level={2} id="water-sources">Water Sources</Heading>

<!-- Taller than the h-80 it was: the watersheds pushed the frame north, and
     the bounds are now nearly square. Fitted into a box twice as wide as it
     is tall the map had to zoom out to fit the height, which spent about
     forty per cent of the width on Salem and Methuen. -->
<div class="h-[26rem] md:col-start-2 md:row-start-1">
  <ShapeMap
    title="Haverhill, the {COUNT_WORD[
      waterBodies.bodies.length
    ]} bodies of water its public supply draws from, and the land draining to each"
    bounds={waterBodies.bounds as [number, number, number, number]}
    areas={supplyAreas}
    outlines={[{ shape: waterBodies.town.shape, name: "Haverhill" }]}
    width={400}
    height={320}
    hoverLabel
    caption="MassDEP, USGS and MassGIS"
  />
</div>

<p>
  Our water is <Link
    href="https://www.haverhillma.gov/living-here/waterwastewater-services/water-supplydrought-information/"
    >primarily replenished through rainfall</Link
  >, which runs into Crystal Lake, Millvale Reservoir and Kenoza Lake. In the spring, snow melt also
  runs into these water supplies, making up another significant source.
</p>

<Heading level={3} id="round-pond">Round Pond</Heading>

<p>
  Round Pond is an additional source of water, if it were drained, it would <Link
    href="https://www.haverhillma.gov/living-here/waterwastewater-services/water-supply-emergency-current-status-projects#5.RoundPond"
    >supply the city for 18 days</Link
  >. It is also currently extremely shallow, which makes it difficult to install temporary pumping
  equipment. Despite these challenges, the city is moving forward with
  <Link href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-december-01-2026"
    >pumping several feet from this supply (timestamp 1:31:39)</Link
  >. The city hasn't fully assessed the environmental impact of drawing from Round Pond, the water
  department
  <Link href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-december-01-2026"
    >plans to be in close communication with the conservation department and stop pumping if they
    notice anything concerning (timestamp 1:33:00)</Link
  >.
</p>

<Heading level={3} id="johnsons-pond">Johnson's Pond</Heading>

<p>
  Another water source the city has used historically is Johnson's Pond, reactivation of which was <Link
    href={STUDY_2000}>studied in 2000</Link
  >. Because of low water quality, though, the cost of treating it proved too expensive.
  Additionally, a portion of that water is in Boxford so Haverhill would have to pay them for
  shares.
</p>

<Heading level={3} id="millvale-reservoir">Millvale Reservoir</Heading>

<p>
  The pumps connected to our bodies of water have limited capacity, so with too much rainfall the
  reservoirs have the potential to overflow. This is particularly true of Millvale Reservoir, which
  is <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-planning-development-meeting-march-30-2026"
    >relatively small and has a large watershed (timestamp 22:43)</Link
  >.
</p>

<p>
  In addition, Millvale's dam is old and has several leaks. The city has plans to rehabilitate or
  replace this dam, but
  <Link href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-december-01-2026"
    >would have to drain the reservoir to do so (timestamp 1:33:34)</Link
  >. This is obviously not an option with our water supply so limited, so this project cannot begin
  until we are no longer in a drought.
</p>

<Heading level={3} id="mwra">Massachusetts Water Resources Authority</Heading>

<p>
  The <Link href="https://www.mwra.com/">MWRA</Link> provides water and sewer to 3.1 million people, and
  an alternative to developing our own water source would be to tie into their system. This <Link
    href="{DEIR}#page=30">was investigated</Link
  >, but estimated to cost nearly $100 million so was discarded as an option.
</p>

<Heading level={3} id="precipitation">Precipitation</Heading>

<p>
  Over the last several years, our rainfall has mostly been <Link
    href="https://xmacis.rcc-acis.org/">below average</Link
  >, and unfortunately this means the water supply has not kept pace with our consumption. As a
  result, each year we've had to draw on our reserves and these are diminishing.
  <Link href="https://www.c2es.org/content/extreme-precipitation-and-climate-change/"
    >Climate change strongly affects precipitation</Link
  >, which means this problem is unlikely to go away any time soon.
</p>

<RainfallChart
  years={data.rainfallYears}
  baseline={data.rainfallBaseline}
  source={data.rainfallSource.portal}
/>

<!-- Floated left, with the paragraph wrapping to its right. A float can do
     this where it could not do it for the rainfall chart: it shortens the
     *line boxes* of the text that follows, which is exactly what a
     paragraph is, where a block-level <figure> would have laid its box out
     underneath instead.

     After the grid rather than inside its left column, which is where this
     first went: in there the paragraph had a floated figure on one side and
     the map's column on the other, and about 400px of the window to set
     itself in. Out here it has the page's full width, the figure takes half
     of that rather than half a column, and nothing is squeezed between two
     figures. `flow-root` contains the float now that the grid cell's own
     formatting context is gone -- without it the float runs on into the
     heading below.

     Full width above the text below `sm`: half a narrow column is not a
     chart, it is a thumbnail.

     Passed in rather than built into the component: the chart is the city's
     picture of the lake, and whether it floats beside this paragraph is a
     fact about this page. -->
<KenozaLevelChart class="mb-3 w-full sm:float-left sm:mt-1 sm:mr-6 sm:mb-2 sm:w-1/2 sm:max-w-2xl" />

<p>
  When snow melts, it runs into our water supply as much as possible. This helps replenish Kenoza in
  the spring, but if it melts too quickly it's subject to the same limitations as heavy rainfall.
  Snowfall melted quickly this year, which <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-september-15-2026"
    >limited our ability to capture it in our water supply (timestamp 35:22)</Link
  >.
</p>

<!-- The reservoirs as the Water Department now publishes them, reading by
     reading, kept current by `npm run reservoirs:update`. Cleared below the
     city's Kenoza chart rather than set beside it: that one is a picture of
     the whole year, this one the emergency since September, and the two
     floated together left the paragraphs between them a column too narrow
     to read. -->
<ReservoirLevelChart class="clear-both mx-auto my-4 max-w-2xl" />

<Heading level={3} id="beaver-dams">Beaver Dams</Heading>

<p>
  <Link href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-october-6-2026"
    >Residents have noticed that more beaver dams have been constructed recently (timestamp 1:30:00)</Link
  >, expressing concerns that this is preventing water from getting into our water supply.
  <Link href="https://www.mass.gov/info-details/addressing-property-damage-from-beaver-activity"
    >These are protected</Link
  >
  because of their
  <Link href="https://www.epa.gov/sciencematters/how-do-beaver-dams-affect-water-quality"
    >ecological benefits</Link
  >, though, so removing them could be complicated.
</p>

<p>
  It should also be noted that these dams create new pools, but they probably don't limit the supply
  all that much. The drought is a result of decreased water coming into the system; removing these
  dams would only give a one-time increase to what's in the lake. One way to think about this is
  that the water behind a beaver dam is like a full tub; if you pour a bottle of water into the tub
  then a bottle's worth of water would overflow.
</p>

<p>
  Even with all of these reasons not to breach dams, the city is desperate enough to replenish
  Kenoza that <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-december-01-2026"
    >it's seeking approval to breach them (timestamp 1:33:20)</Link
  >.
</p>

<Heading level={3} id="new-hampshire-drawdown">New Hampshire Drawdown</Heading>

<p>
  <Link href="https://www.des.nh.gov/news-and-media/state-announces-its-2026-fall-drawdown-lakes"
    >New Hampshire reduces lake levels annually</Link
  >, and
  <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-planning-development-committee-meeting-october-19-2026"
    >some have suggested some of Salem's drawdown could be diverted into our water supply (timestamp
    1:23:10)</Link
  >. There are
  <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-planning-development-committee-meeting-october-19-2026"
    >regulatory restrictions on moving water from other bodies of water into our water supply,
    though, ones which would be complicated to circumvent (timestamp 1:28:10)</Link
  >.
  <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-planning-development-committee-meeting-october-19-2026"
    >Transporting that water would also be extremely expensive (timestamp 1:27:30)</Link
  >, significantly more than other options available to the city to supplement our water supply.
</p>

<Heading level={2} id="consumption">Consumption</Heading>

<p>
  Haverhill consumes approximately 5.5 million gallons of water a day. In dry years, this goes up
  significantly during the summer; when we had all of that rainfall in 2023, <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-september-15-2026"
    >we used 204 million gallons less than in 2022 (timestamp 44:19)</Link
  >
  (<Link
    href="https://media-001-us.cdn.govstack.com/haverhillma-003-us/media/evpcyauo/26-sept-15-drought-emergency-powerpoint.pptx"
    >slide 12</Link
  >, which was considerably drier.
</p>

<WaterUsageChart days={WATER_USAGE} />

<Heading level={3} id="industry-commercial-use">Industrial/Commercial Use</Heading>

<p>
  Haverhill sees <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-september-15-2026"
    >heavy industry use (timestamp 1:18:41)</Link
  >; in 2025,
  <Link href={Router.reference("cy25-water-usage.xlsx")}>51.06% of our total water usage</Link> was from
  the industrial and commercial sectors. The
  <Link href="https://www.epa.gov/sustainability/lean-water-toolkit-chapter-2"
    >nationwide average for these is 29%</Link
  >, which means our community is burdened with 1.21 million gallons per day more than other
  communities our size. It was
  <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-september-15-2026"
    >implied in the September drought update that voluntary conservation has not had a significant
    impact (timestamp 1:19:14)</Link
  >.
</p>

<p>
  Car washes are an extremely visible water consumer, many of which justify operation during
  droughts because of how much water they're able to reclaim. Much of the information out there,
  though, is published by car washes which obviously have a vested interest in remaining open. The
  EPA published <Link
    href="https://www.epa.gov/system/files/documents/2023-11/ws-commercial-bmp-watersenseatwork_section5.4_vehiclewashes.pdf"
    >a guide in 2023</Link
  > which includes some numbers:
</p>

<table>
  <thead>
    <tr>
      <th>Type</th>
      <th>Per Vehicle Use</th>
      <th>Use After Reclamation</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Conveyor Systems</td>
      <td>65.8 gallons</td>
      <td>30.0 gallons</td>
    </tr>
    <tr>
      <td>In-Bay Automatic</td>
      <td>85.3 gallons</td>
      <td>43.3 gallons</td>
    </tr>
    <tr>
      <td>Self-Service</td>
      <td>15.0 gallons</td>
      <td>15.0 gallons</td>
    </tr>
  </tbody>
</table>

<p>
  As you can see, reclamation systems do save a lot of water, but even with those in place they
  still use significantly more than self-service washing. In that situation, reclamation isn't
  possible because of activities like changing oil in the bays which would damage the filters. It's
  possible that the equipment available for self-service translates to significant conservation, but
  it's difficult to compare to home washing because most sources estimating that usage are biased.
</p>

<p>
  Another visible commercial use is golf courses, which are explicitly exempted since watering is
  considered a core function of their business (<Link
    href="https://media-001-us.cdn.govstack.com/haverhillma-003-us/media/evpcyauo/26-sept-15-drought-emergency-powerpoint.pptx"
    >slide 14</Link
  >). According to the water department, though,
  <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-september-15-2026"
    >most golf courses get their water elsewhere (timestamp 1:17:40)</Link
  >. Golf courses aren't particularly forthcoming on their watering practices, though, and depending
  on what they're doing it could still impact drought conditions.
</p>

<Heading level={3} id="well-usage">Well Usage</Heading>

<!-- Figure 7 of the circular the paragraph below links, floated so the text
     explaining a cone of depression runs beside the drawing of one. A float
     shortens the line boxes of the paragraphs that follow, which is what
     sets them alongside it; a block-level figure would sit above them.

     The four panels are this section's whole argument in order: the aquifer
     discharging to the stream, the well drawing on storage, the cone
     reaching far enough to capture water that would have reached the stream,
     and the stream itself feeding the aquifer. At this width the panel
     labels cannot be read, so the figure opens the report it came out of.

     Served from here rather than hotlinked, the promise the rest of the site
     keeps; it is a USGS circular, a federal work and in the public domain. -->
<figure class="not-prose mb-3 w-full sm:float-left sm:mt-1 sm:mr-6 sm:mb-2 sm:w-2/5 sm:max-w-xs">
  <!-- Named for the destination: an `<a>` holding nothing but an `<img>`
       takes the alt as its accessible name, and the alt here is four panels
       of aquifer described in full. The description stays on the image; the
       link says where it goes. -->
  <Link
    href="https://pubs.usgs.gov/circ/1376/pdf/circ1376_barlow_report_508.pdf"
    aria-label="USGS Circular 1376, the report this figure comes from, PDF (opens in a new tab)"
  >
    <img
      src={Router.reference("streamflow-depletion-figure-7.png")}
      width="1200"
      height="1676"
      class="h-auto w-full"
      alt="Four cross-sections of a hypothetical aquifer, stacked. A: under natural conditions, arrows curve down from the land surface through an unconfined aquifer and out into a stream at the right. B: a well pumps near the stream and a cone of depression dips the water table around it, the arrows nearest the well turning towards it while the rest still reach the stream. C: the cone has widened until arrows that had run to the stream turn back towards the well instead. D: the water table has fallen below the stream and arrows run out of the stream into the aquifer. Figure 7 of USGS Circular 1376."
    />
  </Link>
</figure>

<p>
  Well usage can potentially <Link
    href="https://pubs.usgs.gov/circ/1376/pdf/circ1376_barlow_report_508.pdf"
    >have an impact on the available water supply</Link
  >, depending on a combination of geological factors and the location of the well. As a rule of
  thumb, if a well is within the watershed of one of the city's water supplies, pumping from it
  probably reduces what will flow into that supply.
</p>

<p>
  When wells pump, they create something called a cone of depression around them where water begins
  flowing towards the well. If this cone becomes large enough to interact with a nearby stream, the
  flow of that stream will be reduced to supply water to the well. The size of the cone depends
  heavily on geologic factors and how much is being pumped from the well. There doesn't seem to be
  publicly available data on this information for our areas, but the geologically similar Ipswich
  River basin has been <Link href="https://pubs.usgs.gov/wri/wri004029/whole_report.pdf"
    >heavily studied</Link
  >. It was found that well pumping in that area had a significant effect on flow rates of streams
  and rivers.
</p>

<p>
  The location of the well matters greatly. Since all of our water supplies are north of the
  Merrimack, it's incredibly unlikely that wells south of the river would impact them. On the other
  hand, <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-planning-development-meeting-march-30-2026"
    >Crystal Lake is spring-fed (timestamp 19:23)</Link
  >, so if a well is in that watershed it's extremely likely to be influencing drought conditions.
</p>

<Heading level={3} id="new-apartment-buildings">New Apartment Buildings</Heading>

<p>
  There have been concerns expressed about new apartment buildings bringing more people into the
  city than our water supply can handle. In the drought update, the city provided some data on <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-september-15-2026"
    >how much water some of these new buildings use (timestamp 44:26)</Link
  >
  (<Link
    href="https://media-001-us.cdn.govstack.com/haverhillma-003-us/media/evpcyauo/26-sept-15-drought-emergency-powerpoint.pptx"
    >slides 10 and 11</Link
  >). By only measuring the usage of some of those developments, though, it's difficult to see if
  that information is comprehensive enough to fully represent the added strain on our supply.
</p>

<p>
  It's possible to get a closer approximation of new apartment usage by combining
  <Link
    href="https://www.census.gov/data/tables/time-series/demo/popest/2020s-total-cities-and-towns.html"
    >population information from the census</Link
  >
  with general usage statistics. There were 1,040 new residents added to the city in the last five years
  (difference between highest and lowest population years, 68,416 - 67,376), and each of these uses approximately
  <Link
    href="https://www.mass.gov/info-details/public-water-supply-tools-resources-performance-standards"
    >51 gallons a day</Link
  >. This translates to 53,040 gallons (1,040 * 51 gallons), which is 0.964% of our overall usage
  (53,040 gallons / 5,500,000 gallons).
</p>

<PopulationChart years={POPULATION} />

<p>
  This calculation has some degree of error, but these factors go in both directions and hopefully
  balance each other:
</p>

<ul>
  <li>
    The 2020 decennial census resulted in an upward adjustment of the population, making it
    difficult to use earlier numbers to exclude apartments constructed prior to that year.
  </li>
  <li>
    Some of the new residents included in this calculation may have moved into a more traditional
    home.
  </li>
  <li>
    Residents in apartment buildings do not have lawns, so outdoor water use is extremely minimal.
  </li>
  <li>
    Older homes use substantially more water than new construction; for example, our average of 51
    is significantly higher than the <Link
      href="https://www.mass.gov/info-details/public-water-supply-tools-resources-performance-standards"
      >Boston average of 38.1</Link
    >.
  </li>
</ul>

<p>
  Despite the limited impact, the city will be discussing
  <a
    href={Router.meetingItem(
      "city-council-2026-12-08",
      "building-permit-and-water-connection-moratoriums",
    )}>a moratorium on building permits and water connections</a
  >
  on December 8th.
</p>

<Heading level={2} id="city-response">City Response</Heading>

<p>
  Earlier this year, the city
  <Link href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-june-2-2026"
    >acquired property (timestamp 13:06)</Link
  >
  to allow us to pull water from the Merrimack River. This project will
  <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-september-15-2026"
    >take about two years to complete (timestamp 42:48)</Link
  >, so they are working on building
  <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-september-15-2026"
    >a connection to Methuen's water supply (timestamp 38:45)</Link
  > as a precaution if ours gets too low.
</p>

<Heading level={3} id="merrimack-river">Merrimack River</Heading>

<!-- The city's own drawing of a radial collector well, from its 2016
     handout "Meeting Water Supply Needs Now and into the Future", floated
     left of this section's paragraphs the way the USGS figure is above.
     Extracted from that PDF at its embedded resolution rather than taken
     from a screenshot: the same diagram circulates without its "VERTICAL
     CAISSON" label, and the city's copy is both the sharper one and the one
     with a source to cite. Its transparency mask is applied over white and
     the drop shadow cropped off, which `pdfimages` alone leaves as a black
     frame. Served from here so the page does not depend on
     the city keeping a ten-year-old PDF up; the figure opens it. -->
<figure class="not-prose mb-3 w-full sm:float-left sm:mt-1 sm:mr-6 sm:mb-2 sm:w-2/5 sm:max-w-sm">
  <Link
    href="https://www.haverhillma.gov/media/lkbnzone/meetingwatersupplyneeds.pdf"
    aria-label="Meeting Water Supply Needs Now and into the Future, the City of Haverhill handout this diagram comes from, PDF (opens in a new tab)"
  >
    <img
      src={Router.reference("radial-collector-well-diagram.jpg")}
      width="634"
      height="406"
      class="h-auto w-full"
      alt="Cross-section of a radial collector well beside the Merrimack River. A vertical caisson stands on the riverbank, sunk through sand to bedrock and filled with water, with a pipe at its top labelled To Treatment Plant. From its foot, screen laterals run out through the sand beneath the river."
    />
  </Link>
</figure>

<p>
  The city is building a <Link
    href="https://www.haverhillma.gov/living-here/projects-of-public-interest/temporary-water-supply-connection-radial-collector-well/"
    >Radial Collector Well</Link
  >
  to collect from the groundwater beneath the Merrimack. This is estimated to provide up to
  <Link
    href="https://www.haverhillma.gov/living-here/waterwastewater-services/water-supply-emergency-current-status-projects"
    >5-9 million gallons a day</Link
  >, effectively doubling our available water supply. This project
  <Link href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-june-2-2026"
    >will cost around $26 million (timestamp 24:00)</Link
  >, which is expected to increase water bills by
  <Link
    href="https://www.haverhillma.gov/news/posts/haverhill-mayor-shares-progress-update-on-projects-to-replenish-city-s-water-supply/"
    >$14 per quarter</Link
  >.
</p>

<p>
  <Link href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-june-2-2026"
    >309 E Broadway was acquired for $1.8 million (timestamp 30:01)</Link
  >
  and construction is projected to begin in
  <Link
    href="https://www.haverhillma.gov/living-here/waterwastewater-services/water-supply-emergency-current-status-projects#4.PermanentRadialCollectorWell%E2%80%93MerrimackRiver"
    >April of 2027 and be completed in July of 2028</Link
  >. The geologic properties beneath the river make this location
  <Link href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-june-2-2026"
    >uniquely suited for collection (timestamp 15:11)</Link
  >, but obtaining it was somewhat challenging. The owner was not willing to sell the portion of
  land the city needed for this project, and on March 10th, City Council
  <Link href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-march-10-2026"
    >pushed back on the use of eminent domain (timestamp 39:00)</Link
  >. The city was then able to negotiate a friendlier taking of the full property which was
  <Link href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-june-2-2026"
    >approved by City Council on June 2nd (timestamp 50:40)</Link
  >. It should also be noted that
  <Link href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-june-2-2026"
    >this project dates back to 2012 (timestamp 26:45)</Link
  >, when the property was originally identified and a loan order approved by the council.
</p>

<!-- The City Engineering Division's "Water Supply Plan" of December 1,
     2026, redrawn over the street map rather than shown as the picture it
     is: the pipes are the point, and on our map a reader can zoom in to see
     which street a pipe runs under. `water-supply-plan.ts` has how the
     city's map was fitted to the ground and how far to trust each line.
     Between the radial collector well, whose site and pipeline it shows,
     and drawing from the river itself; cleared below the well diagram
     floated at the top of the section. -->
<figure class="not-prose clear-both my-4">
  <div class="h-[28rem]">
    <ShapeMap
      title="The City of Haverhill's Water Supply Plan: a proposed pipeline from the radial collector well and test well site at 309 East Broadway to Millvale Reservoir, and the existing main from the Millvale pump station to Kenoza Lake"
      bounds={[-71.0575, 42.7745, -71.0225, 42.7965]}
      areas={planLakes}
      lines={[
        {
          points: EXISTING,
          name: "Existing main, Millvale pump station to Kenoza Lake",
          label: "Existing Main",
          colour: "#0f172a",
        },
        {
          points: PROPOSED,
          name: "Proposed pipeline, East Broadway and Millvale Road from the well site to Millvale Reservoir",
          label: "Proposed Pipeline",
          dashed: true,
          colour: "#0f172a",
        },
        {
          points: INTO_MILLVALE,
          name: "Proposed pipeline, into Millvale Reservoir",
          dashed: true,
          colour: "#0f172a",
        },
      ]}
      markers={[
        {
          lon: WELL_SITE[0],
          lat: WELL_SITE[1],
          name: "Radial collector well and test well site, 309 East Broadway",
          label: "RCW and Test Well Site",
          href: "https://www.haverhillma.gov/living-here/projects-of-public-interest/temporary-water-supply-connection-radial-collector-well/",
          external: true,
        },
        {
          lon: PUMP_STATION[0],
          lat: PUMP_STATION[1],
          name: "Existing Millvale pump station",
          label: "Millvale Pump Station",
        },
      ]}
      width={640}
      height={448}
      hoverLabel
      caption="Pipelines traced from the City of Haverhill Engineering Division's Water Supply Plan, December 1, 2026; lakes from USGS"
    />
  </div>
  <!-- Where the city's map was shown, so a reader can check the tracing
       against it: on screen in HC Media's recording of the Council's
       sitting of December 1, 2026. ShapeMap's own caption is plain text,
       so the link sits under it. -->
  <p class="mt-1 text-xs text-slate-500">
    Presented to the City Council on December 1, 2026 (<Link
      class="underline"
      href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-december-01-2026"
      >recording, timestamp 1:09:31</Link
    >).
  </p>
</figure>

<p>
  On November 17, 2026, the <Link
    href="https://www.haverhillma.gov/news/posts/haverhill-mayor-takes-proactive-steps-to-address-water-supply-emergency/"
    >city announced</Link
  >
  that, in addition to drawing from a test well they had set up as part of the radial collector well permitting
  process (<Link
    href="https://www.haverhillma.gov/living-here/waterwastewater-services/water-supply-emergency-current-status-projects#2.TemporaryEmergencyWaterSupply%E2%80%93EastBroadwayTestWell"
    >limited to 600,000 gallons per day</Link
  >), they were seeking emergency approval to draw water directly from the Merrimack. This will
  involve extensive testing and approvals, but if they are able to clear those hurdles the water
  will be pumped into Millvale Reservoir. MassDEP responded with
  <Link href={EMERGENCY_ORDER}>a strongly worded letter</Link> explaining how detrimental this step would
  be, comparing the situation to Flint, Michigan. The city's interpretation of the letter is more positive,
  though,
  <Link href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-december-01-2026"
    >saying it wasn't expressly forbidden and that it provides a pathway to approval (timestamp
    1:06:50)</Link
  >.
  <Link href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-december-01-2026"
    >This option is being explored as a last resort (timestamp 1:16:50)</Link
  >, but approval of a new water source takes time and this process needs to be started so it is an
  option if we get to that point.
</p>

<Heading level={3} id="emergency-petition">Emergency Petition</Heading>

<p>
  On November 18th, MassDEP <Link href={EMERGENCY_ORDER}>approved a petition</Link> to declare an emergency
  in Haverhill. This petition explicitly excludes drawing water from the Merrimack, although it does allow
  the city to continue pursuing plans to do so in the future.
</p>

<Heading level={3} id="methuen">Methuen</Heading>

<p>
  As mentioned earlier, we will soon have the ability to obtain water from Methuen. The connection
  will be made <Link href="https://www.facebook.com/share/v/1FndbVQKTS/">along 110</Link>, and this
  will ensure that if rainfall stays low for the next couple of years, the city's demand will
  continue to be met. This will be
  <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-september-15-2026"
    >more expensive than using our own supply (timestamp 58:30)</Link
  >, although the exact impact on water rates has not been provided.
</p>

<p>
  <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-september-15-2026"
    >The pipe for this connection is already mostly built (timestamp 57:50)</Link
  >. There was a
  <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-september-15-2026"
    >water chemistry issue (timestamp 38:55)</Link
  >
  delaying this step, but this
  <Link
    href="https://www.haverhillma.gov/living-here/projects-of-public-interest/methuen-water-connection/"
    >has been resolved</Link
  >
  and we are projected to start drawing from this source in January of 2027. The chemistry issue will
  not be fully resolved by then, which
  <Link href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-december-15-2026"
    >might cause a change in odor to the water (timestamp 23:00)</Link
  >.
</p>

<Heading level={3} id="ordinance-changes">Ordinance Changes</Heading>

<p>
  On October 6th, City Council approved <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-october-6-2026"
    >many revisions to the water use ordinance (timestamp 41:29)</Link
  >
  to reduce resident usage during drought conditions. These include increased fines for violations such
  as lawn irrigation and new requirements for new and upgraded irrigation systems. These changes were
  <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-planning-development-meeting-march-30-2026"
    >originally discussed on March 30th</Link
  >, and several provisions were removed from those discussed. Most significantly, this included any
  restrictions for well users and irrigation restrictions during non-drought conditions.
</p>

<Heading level={3} id="tiered-rates">Tiered Rates</Heading>

<p>
  City Council ordered the water department to <Link
    href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-september-15-2026"
    >investigate tiered rates in mid-September (timestamp 1:32:20)</Link
  >
  during the drought update. These will hopefully curtail industry/commercial usage, but if they don't
  they will at least offset the costs associated with pulling water from Methuen or building the Radial
  Collector Well. These could be implemented immediately once that investigation is complete. In December
  the Mayor revealed that
  <Link href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-december-15-2026"
    >tiered rates will be introduced in January (timestamp 16:00)</Link
  >. Unfortunately, the results of that investigation have never been discussed, and
  <Link href="http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-december-01-2026"
    >the only update we've received thus far is that it's "on the horizon" (timestamp 1:44:31)</Link
  >.
</p>

<Heading level={2} id="history">History</Heading>

<p>
  The city has known that we would eventually need to pull water from the Merrimack River for an
  <Link href="{DEIR}#page=23">extremely long time</Link>, dating back to some exploratory work in
  the 60s. In 1971,
  <Link href={STUDY_1971}>a three stage plan was outlined</Link>
  proposing that the third stage develop the Merrimack River in 2008. In 1987,
  <Link href={STUDY_1987}>it was concluded</Link>
  that even if we drew from Johnson's Pond, drawing from the Merrimack would still be necessary to meet
  demand. There was also
  <Link href={STUDY_1996}>a study in 1996</Link>
  which predicted that the city would no longer be able to meet demand by 2015.
  <Link href={STUDY_2000}>A 2000 study</Link> reaffirmed the limited supply and determined that reactivating
  Johnson's Pond would be infeasible because of poor water quality.
</p>

<p>
  In 2010 <Link href={STUDY_2010}>a water system master plan</Link>
  was created again recommending the Merrimack River. In response to this, Mayor Fiorentini created a
  Water Supply Committee which
  <Link href="{DEIR}#page=25">met monthly for six months</Link>. The outcome was
  <Link href={STUDY_2011}>the following recommendations</Link>:
</p>

<ul>
  <li>The Merrimack River needs to become a water source for the city.</li>
  <li>Direct withdrawal will be unpopular so groundwater recharged by the river is necessary.</li>
  <li>The new water source must be able to accomodate future growth of the city.</li>
  <li>Efforts should begin in 2012 and continue until a permit has been obtained.</li>
</ul>

<p>
  <Link href="{DEIR}#page=25">Initial exploration began in 2012</Link>, as suggested, and
  <Link href="{DEIR}#page=26">identified five potential sites</Link>, which was narrowed to three
  after additional screening. Between 2012 and 2013
  <Link href="{DEIR}#page=26">test wells were installed at these three sites</Link>, and testing
  continued through 2014 which identified 309 East Broadway as the most effective site. In late
  2016,
  <Link href="{DEIR}#page=27">the 10-inch test well</Link> now being used to help us in our current emergency
  was constructed for more extensive testing.
</p>

<p>
  Once 309 East Broadway was identified in 2016, the city approached the property owner to open
  negotiations. While the details of these negotiations are private, we know that they continued
  until 2026 when the city used eminent domain to take the entire property. It's also clear that
  <Link href="{DEIR}#page=36">many different options were discussed</Link>, ranging from purchasing
  just what was necessary to purchasing the entire property. In the end, the city agreed to purchase
  the entire property in return for the owner not contesting eminent domain.
</p>

<Heading level={2} id="references">References</Heading>

<References />
