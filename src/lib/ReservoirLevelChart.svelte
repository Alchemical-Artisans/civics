<!--
  How far each of the city's reservoirs stands below full, reading by reading,
  as the Water Department publishes them during the water supply emergency.

  **Feet below full, not elevation**, so four reservoirs share one axis: their
  gauges read 39 to 151 feet, and on one elevation scale every line would be
  flat. The sheet itself prints the figure in its table, and states that an
  elevation is not a depth or a volume -- which is why the caption repeats it,
  since one axis invites comparing a foot of one with a foot of another.

  **Solid, with a marker on every reading**, because every point is a number
  the city printed -- the register this site draws a published series in,
  against the dotted lines of a reading off a picture. The segment between two
  markers is drawn straight across days nobody measured, as the city's own
  chart draws it; the markers are what say where the measurements are.

  **Zero at the top**, full being where the water starts and a falling level
  reading as a falling line.

  The record grows by itself: `npm run reservoirs:update`, a step of
  `metadata:update`, adds each sheet the city publishes, and this draws
  whatever span the readings cover.
-->
<script lang="ts">
  import { COLOURS } from "./chart-colours"
  import { formatLongDate } from "./calendar"
  import {
    RESERVOIRS,
    RESERVOIR_READINGS,
    RESERVOIR_SOURCE,
    type ReservoirReading,
  } from "./reservoir-levels"

  let {
    readings = RESERVOIR_READINGS,
    class: className = "",
  }: { readings?: ReservoirReading[]; class?: string } = $props()

  const WIDTH = 460
  const PAD = { top: 22, right: 112, bottom: 26, left: 30 }
  const PLOT_H = 150
  const HEIGHT = PAD.top + PLOT_H + PAD.bottom
  const PLOT_W = WIDTH - PAD.left - PAD.right

  const feet = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })
  const day = (date: string) => Date.parse(`${date}T00:00:00Z`) / 86_400_000
  const short = (date: string) => `${Number(date.slice(5, 7))}/${Number(date.slice(8, 10))}`

  /** A day either side of the readings, so the first and last markers clear the frame. */
  const span = $derived.by(() => {
    const days = readings.map((r) => day(r.date))
    return { from: Math.min(...days) - 1, to: Math.max(...days) + 1 }
  })
  const x = (date: string) => PAD.left + ((day(date) - span.from) / (span.to - span.from)) * PLOT_W

  /** Five-foot steps down from full at the top. */
  const scale = $derived.by(() => {
    const deepest = Math.max(...readings.map((r) => r.below), 5)
    const low = Math.ceil(deepest / 5) * 5
    const y = (v: number) => PAD.top + (v / low) * PLOT_H
    const ticks: number[] = []
    for (let v = 0; v <= low; v += 5) ticks.push(v)
    return { low, y, ticks }
  })

  const series = $derived(
    RESERVOIRS.map((name, i) => {
      const points = readings
        .filter((r) => r.reservoir === name)
        .sort((a, b) => a.date.localeCompare(b.date))
      return {
        name,
        colour: COLOURS[i],
        points,
        last: points.at(-1),
        path: points
          .map((p, k) => `${k ? "L" : "M"}${x(p.date).toFixed(1)} ${scale.y(p.below).toFixed(1)}`)
          .join(" "),
      }
    }).filter((s) => s.points.length),
  )

  /**
   * End labels, nudged apart where two reservoirs finish within a line's
   * height of each other -- Crystal and Millvale did on the first sheet, a
   * foot apart. Only the label moves; the line ends where its reading is.
   */
  const endLabels = $derived.by(() => {
    const placed = series
      .filter((s) => s.last)
      .map((s) => ({ s, y: scale.y(s.last!.below) }))
      .sort((a, b) => a.y - b.y)
    for (let i = 1; i < placed.length; i++)
      placed[i].y = Math.max(placed[i].y, placed[i - 1].y + 12)
    return placed
  })

  /** Axis dates: every day a reading falls on, which is few enough to print. */
  const dates = $derived([...new Set(readings.map((r) => r.date))].sort())
  const axisDates = $derived(dates.filter((d, i) => i === 0 || x(d) - x(dates[i - 1]) >= 26))
</script>

<figure class="not-prose {className}">
  <svg
    viewBox="0 0 {WIDTH} {HEIGHT}"
    class="block h-auto w-full"
    role="group"
    aria-label="Feet below full for Haverhill's reservoirs, from {formatLongDate(
      dates[0],
    )} to {formatLongDate(dates.at(-1)!)}"
  >
    <text x={PAD.left} y={PAD.top - 9} class="fill-slate-600 text-[11px] font-medium">
      Feet below full
    </text>

    {#each scale.ticks as tick (tick)}
      <line
        x1={PAD.left}
        x2={PAD.left + PLOT_W}
        y1={scale.y(tick)}
        y2={scale.y(tick)}
        stroke={tick === 0 ? "#94a3b8" : "#e2e8f0"}
      />
      <text
        x={PAD.left - 6}
        y={scale.y(tick) + 4}
        text-anchor="end"
        class="fill-slate-500 text-[11px]"
      >
        {tick}
      </text>
    {/each}

    {#each series as line (line.name)}
      {#if line.points.length > 1}
        <path
          d={line.path}
          fill="none"
          stroke={line.colour}
          stroke-width="2"
          stroke-linejoin="round"
        />
      {/if}
      {#each line.points as p (p.date)}
        <!-- Each reading is focusable and names itself, the way every mark on
             this site's charts does, so nothing is only visible to a mouse. -->
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <g
          tabindex="0"
          role="img"
          aria-label="{line.name}, {formatLongDate(p.date)}: {feet.format(
            p.elevation,
          )} feet, {feet.format(p.below)} below full"
          class="outline-none [&:focus-visible>circle]:stroke-slate-900"
        >
          <title
            >{line.name}, {formatLongDate(p.date)}: {feet.format(p.elevation)} ft ({feet.format(
              p.below,
            )} below full)</title
          >
          <!-- A hit target bigger than the marker. -->
          <circle cx={x(p.date)} cy={scale.y(p.below)} r="9" fill="transparent" />
          <circle
            cx={x(p.date)}
            cy={scale.y(p.below)}
            r="4"
            fill={line.colour}
            stroke="white"
            stroke-width="2"
          />
        </g>
      {/each}
    {/each}

    {#each endLabels as { s, y } (s.name)}
      <text x={PAD.left + PLOT_W + 8} {y} dy="4" class="fill-slate-700 text-[11px]">
        {s.name.replace(/ (Lake|Reservoir)$/, "")}
        <tspan class="fill-slate-500 tabular-nums">{feet.format(s.last!.below)}</tspan>
      </text>
    {/each}

    {#each axisDates as d (d)}
      <text x={x(d)} y={HEIGHT - 8} text-anchor="middle" class="fill-slate-500 text-[11px]">
        {short(d)}
      </text>
    {/each}
  </svg>

  <ul class="mt-2 flex list-none flex-wrap items-baseline gap-x-3 gap-y-1 p-0 text-xs">
    {#each series as line (line.name)}
      <li class="m-0 flex items-center gap-1.5">
        <span class="inline-block h-[2px] w-4 rounded" style="background: {line.colour}"></span>
        <span class="text-slate-700">{line.name}</span>
      </li>
    {/each}
    <li class="m-0 ml-auto text-slate-500">
      <a href={RESERVOIR_SOURCE.latest.url} target="_blank" rel="external noopener noreferrer"
        >Source: Water Department, updated {formatLongDate(RESERVOIR_SOURCE.latest.updated).replace(
          /^\w+, /,
          "",
        )}</a
      >
    </li>
  </ul>

  <div class="sr-only">
    <table>
      <caption>Reservoir elevations, feet</caption>
      <thead>
        <tr>
          <th scope="col">Reservoir</th>
          <th scope="col">Date</th>
          <th scope="col">Elevation</th>
          <th scope="col">Below full</th>
        </tr>
      </thead>
      <tbody>
        {#each series as line (line.name)}
          {#each line.points as p (p.date)}
            <tr>
              <th scope="row">{line.name}</th>
              <td>{formatLongDate(p.date)}</td>
              <td>{feet.format(p.elevation)}</td>
              <td>{feet.format(p.below)}</td>
            </tr>
          {/each}
        {/each}
      </tbody>
    </table>
  </div>
  <figcaption class="mt-1 text-xs text-slate-500">
    "Water surface elevations do not represent water depths or remaining storage volumes."
  </figcaption>
</figure>
