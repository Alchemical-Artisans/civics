<!--
  The Water Department's own chart of Kenoza Lake's level, shown as the city
  drew it.

  **Not redrawn here.** The level series exists only as this picture, so a
  chart of ours would be a reading of it rather than the measurement, and the
  coloured bands are the Water Department's own definition of each drought
  stage. `$lib/kenoza-levels.ts` reads points back off an earlier version of
  it, by pixel -- the September 15 chart its `KENOZA_SOURCE` names -- but
  those carry their method and their precision with them, and this is the
  picture a reader is shown.

  **The version shown is the newest the Water Department has presented**,
  which is Robert Ward's update to the City Council of December 1, 2026
  (agenda item 5.7, the Water Emergency Declaration Update). The city has not
  posted it as a file: it is on screen in HC Media's recording of that
  sitting, so the copy here is a screenshot of the recording at 53:29, and the
  picture links to the recording rather than to a page of the city's. The
  September chart's page on haverhillma.gov now redirects to the outdoor
  water ban, which is a second reason not to link there.

  The December chart is not the September one updated: its legend renames the
  stages -- Drought Watch, Level 1 Mild Drought, Level 2 Significant Drought,
  a Level 3 Critical Drought Line, and Level 4 Drought Emergency beneath it --
  where the September chart's were Watch, Warning, Emergency and Critical.
  The alt text describes the December chart's own labels.

  **Committed rather than hotlinked**, by way of `Router.excerptFile`: the
  file is served from the excerpt store, so the page depends on neither the
  recording staying up nor a frame of it being fetchable.

  **Where it sits is the caller's business**, so the figure takes a `class`
  and brings no layout of its own beyond `not-prose`. Floated beside a
  paragraph on `/issues/drought`, it could as easily be a column on another page,
  and that is a fact about the page rather than about the chart.
-->
<script lang="ts">
  import { Router } from "$lib/router"

  let { class: className = "" }: { class?: string } = $props()

  /**
   * The sitting it was presented at, and the item under which the excerpt is
   * filed: Robert Ward's update on the Water Emergency Declaration.
   */
  const MEETING = "city-council-2026-12-01"
  const CHART = "water-emergency-declaration-update/kenoza-chart.png"

  /** HC Media's recording of the sitting; the chart is on screen at 53:29. */
  const RECORDING =
    "http://haverhillcommunitytv.org/video/haverhill-city-council-meeting-december-01-2026"
  const TIMESTAMP = "53:29"

  const file = Router.excerptFile(MEETING, CHART)
</script>

<figure class="not-prose {className}">
  <!-- The picture links to the recording it was taken from, which is where a
       reader can hear the Water Department explain it. `width` and `height`
       are the file's own pixels, so the box is reserved before it loads and
       nothing jumps; `h-auto w-full` scales it from there.

       The link is named for where it goes, because the picture's own alt is
       what names it otherwise: an `<a>` holding nothing but an `<img>` takes
       the alt as its accessible name, so a screen reader would announce a
       hundred words describing bands and trend lines and never say where the
       link goes. The description stays on the image; `aria-label` here is
       the destination. -->
  <a
    href={RECORDING}
    target="_blank"
    rel="external noopener noreferrer"
    aria-label="HC Media's recording of the City Council meeting of December 1, 2026, where the Water Department presented this chart at {TIMESTAMP} (opens in a new tab)"
  >
    <img
      src={file}
      width="939"
      height="744"
      class="h-auto w-full rounded-lg"
      alt="The Water Department's chart, Kenoza Lake Drought Stages with Current, 2025, and Average Levels, as presented to the City Council on December 1, 2026. The vertical axis is the lake level in feet, from 94 to 116, against the calendar year. Coloured bands set the drought stage at each date, deepening downward from Drought Watch through Level 1 Mild Drought and Level 2 Significant Drought to a Level 3 Critical Drought Line, with Level 4 Drought Emergency beneath it. Three lines are drawn: the 36-year average level, peaking near 113 feet in May; the 2025 level trend, peaking near 112.6 feet in mid-June and falling to about 102 by the end of December; and the current level, which rises only to about 105.7 in early June before falling to a labelled 97.2 feet at the start of December, inside the Level 4 Drought Emergency band."
    />
  </a>
  <figcaption class="mt-1 text-xs text-slate-500">
    Presented to the City Council on December 1, 2026 (<a
      class="underline"
      href={RECORDING}
      target="_blank"
      rel="external noopener noreferrer">recording, timestamp {TIMESTAMP}</a
    >).
  </figcaption>
</figure>
