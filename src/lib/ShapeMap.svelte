<!--
  A map of shapes over a street map: Haverhill's precincts, each a link to its
  own page, the wards outlined around them, and the polling places as pins.

  An SVG drawn at build time over OpenStreetMap's tiles; see `$lib/map` for why
  it is not a map library, and for the arithmetic. The short of it is that a
  shape here is an `<a>`, so the map works as a set of links before anything
  hydrates and for a reader who never sees it -- each link is named in words,
  and every page that draws one also lists what it draws in a table, so the
  map is a way into the page rather than the only one.

  `not-prose`: a picture, not a reading column, the same as `AddressMap`.

  **A map is interactive unless it is told not to be.** It fills the height its
  parent gives it and, once the page has hydrated, pans (drag), zooms (wheel,
  pinch, the buttons) and fetches finer tiles as it goes in. Until then it is
  the same static SVG as any other, framed in advance, so the links and the
  picture are there with no script.

  `interactive={false}` is the exception, and the one place that takes it is
  the landing page's own card, which is itself a single link: drag-to-pan
  fights a link that wants to be clicked, and wheel-zoom would swallow the
  page's scroll. Anywhere else, a reader who wants detail should be able to go
  and get it, so the prop appears at a call site only where the map departs
  from that.
-->
<script lang="ts">
  import { onMount, untrack } from "svelte"
  import { SvelteMap } from "svelte/reactivity"
  import { Router } from "$lib/router"
  import {
    frame,
    labelPoint,
    pathOf,
    pathOfLine,
    project,
    tiles,
    type Bounds,
    type LonLat,
    type Shape,
  } from "$lib/map"

  interface Area {
    id: string
    shape: Shape
    /** Its accessible name, and the tooltip on hover. */
    name: string
    href?: string
    /**
     * Called when the shape is clicked, for one that selects something on the
     * page rather than going to another. Ignored where there is an `href`.
     */
    onselect?: () => void
    /** Drawn over the street map in this colour. */
    fill: string
    /** 0 to 1; the shapes a page is about are filled more strongly than their neighbours. */
    opacity: number
    /** The short text drawn inside it, if any. */
    label?: string
  }

  interface Line {
    /** The run of the street, in the order it runs. */
    points: LonLat[]
    /** Its accessible name, and the tooltip on hover. */
    name: string
    /** The short text drawn at its middle, if any. */
    label?: string
    /**
     * Drawn in dashes: something planned rather than built, the way an
     * engineering plan draws a proposed pipe against an existing one.
     */
    dashed?: boolean
    /** The run's colour, where red -- a street an ordinance names -- is wrong. */
    colour?: string
  }

  interface Marker {
    lon: number
    lat: number
    /** Its accessible name, and the tooltip on hover. */
    name: string
    /** The short text drawn beside it, if any. */
    label?: string
    /** Where the pin goes when it is clicked. */
    href?: string
    /** Whether `href` leaves the site, which decides the new tab and the warning. */
    external?: boolean
    /**
     * Called when the pin is clicked, for one that reveals something on the
     * page rather than going anywhere. Ignored where there is an `href`.
     */
    onselect?: () => void
  }

  let {
    title,
    bounds,
    areas,
    outlines = [],
    lines = [],
    markers = [],
    width = 800,
    height = 560,
    caption = "",
    interactive = true,
    hoverLabel = false,
    focus = null,
  }: {
    /** What the map shows, as one phrase: the figure's accessible name. */
    title: string
    bounds: Bounds
    areas: Area[]
    /** Heavier lines drawn over the areas -- wards around precincts. */
    outlines?: { shape: Shape; name: string }[]
    /**
     * Runs of street drawn over the map: the stretch an ordinance names, from
     * one cross street to the next. A line rather than a shape, because that
     * is what a stretch of road is.
     */
    lines?: Line[]
    markers?: Marker[]
    /** The size it is laid out for, which picks the zoom; it scales to its container. */
    width?: number
    height?: number
    /**
     * Credit for the shapes, which the tiles' own credit does not cover. A map
     * of pins alone has nothing of ours in it to credit, and leaves it out.
     */
    caption?: string
    /**
     * Fill the parent's height and, once hydrated, pan and zoom. On by
     * default; pass `false` only for a map that cannot have it -- see the
     * comment at the top of this file for the one that cannot.
     *
     * An interactive map needs a height from its parent and has a 20rem floor
     * of its own, so a container that sizes itself to its contents needs an
     * explicit height.
     */
    interactive?: boolean
    /**
     * Name each area as the pointer crosses it, drawn on the map rather than
     * left to the browser's own `<title>` tooltip.
     *
     * For a map too small to carry standing labels: `label` text is sized as a
     * fraction of the map's width, so on a map a quarter the usual size it
     * comes out at around six pixels, and close neighbours collide. One label
     * at a time, at a fixed readable size, says the same thing without either
     * problem. Off by default, because a map with room for standing labels is
     * better off with them -- a reader should not have to hunt.
     *
     * It also makes a plain area focusable, so the names are reachable by
     * keyboard; an area that is already a link or a button is focusable
     * anyway.
     */
    hoverLabel?: boolean
    /**
     * A point to keep in view: a place a reader searched for. The zoom is
     * left where the reader set it -- a search drops a pin, it does not
     * dive to street level -- and the map pans to centre the point only
     * when it would otherwise be off screen. Only an interactive, hydrated
     * map can move, so on any other it does nothing; draw a marker at the
     * same point as well, which is what shows the place either way.
     */
    focus?: LonLat | null
  } = $props()

  const f = $derived(frame(bounds, width, height))

  /** The area under the pointer or holding focus, when `hoverLabel` is on. */
  let named = $state<string | null>(null)
  const naming = $derived(hoverLabel ? (areas.find((a) => a.id === named) ?? null) : null)

  // -- Pan and zoom. ---------------------------------------------------------
  // The view is a centre in the frame's pixels and `s`, screen pixels per
  // frame pixel. Shapes stay drawn once, at the frame's zoom; only the viewBox
  // moves, and the tiles are re-chosen at whatever zoom `s` has reached.
  const MAX_TILE_ZOOM = 19

  let live = $state(false)
  onMount(() => (live = interactive))

  let box = $state({ w: 0, h: 0 })
  let view = $state<{ cx: number; cy: number; s: number } | null>(null)
  let svg = $state<SVGSVGElement>()

  const fit = $derived(box.w && box.h ? Math.min(box.w / f.width, box.h / f.height) : 1)
  const home = $derived({ cx: f.x + f.width / 2, cy: f.y + f.height / 2, s: fit })
  const v = $derived(view ?? home)
  const minS = $derived(fit / 2)
  const maxS = $derived(2 ** (MAX_TILE_ZOOM - f.z))

  // A new frame -- another precinct -- starts from its own fit.
  $effect(() => {
    void f
    untrack(() => (view = null))
  })

  const shown = $derived(
    live && box.w
      ? {
          x: v.cx - box.w / (2 * v.s),
          y: v.cy - box.h / (2 * v.s),
          width: box.w / v.s,
          height: box.h / v.s,
        }
      : f,
  )
  const tileZoom = $derived(
    live ? Math.min(MAX_TILE_ZOOM, Math.max(1, Math.round(f.z + Math.log2(v.s)))) : f.z,
  )
  const tileScale = $derived(2 ** (tileZoom - f.z))
  const tileList = $derived(
    tiles({
      z: tileZoom,
      x: shown.x * tileScale,
      y: shown.y * tileScale,
      width: shown.width * tileScale,
      height: shown.height * tileScale,
    }),
  )

  // Text and pins are sized to the frame rather than in pixels, since a static
  // SVG scales: a fixed 12 would be unreadable on a phone and shouting on a
  // desktop. A live map is drawn at its own pixel size, so there it is pixels.
  const unit = $derived(live ? 14 / v.s : f.width / 64)

  /**
   * The hover name's size, the same bargain `unit` makes one line up: in
   * frame coordinates, so a constant figure would shrink as a reader zooms
   * out and swell as they zoom in. `live ? n / v.s` holds it at n screen
   * pixels whatever the zoom; the static branch is a fraction of the map,
   * which is the only thing a static map can be measured against.
   *
   * Larger than `unit` on purpose. This is one name shown on request, where
   * `unit` sizes labels that all have to sit on the map at once.
   */
  const nameSize = $derived(live ? 15 / v.s : f.width / 22)

  /**
   * The white casing round a label, the same bargain again. It was a fixed
   * `3px` in the stylesheet, which in an SVG means three of the frame's
   * pixels: right on a static map, and on a live one zoomed to street level
   * thirty-odd times that, a white blob swallowing the label it was meant to
   * set off.
   */
  const casing = $derived(live ? 3 / v.s : 3)

  const zoomAt = (px: number, py: number, factor: number) => {
    const s = Math.min(maxS, Math.max(minS, v.s * factor))
    const wx = v.cx - box.w / (2 * v.s) + px / v.s
    const wy = v.cy - box.h / (2 * v.s) + py / v.s
    view = { cx: wx - px / s + box.w / (2 * s), cy: wy - py / s + box.h / (2 * s), s }
  }
  const zoomBy = (factor: number) => zoomAt(box.w / 2, box.h / 2, factor)

  // Tracks `focus` alone: a resize or a pan afterwards must not snap the
  // view back to the last search.
  $effect(() => {
    const target = focus
    if (!target) return
    untrack(() => {
      if (!live) return
      const [cx, cy] = project(target, f.z)
      const inView =
        cx >= shown.x &&
        cx <= shown.x + shown.width &&
        cy >= shown.y &&
        cy <= shown.y + shown.height
      if (!inView) view = { ...v, cx, cy }
    })
  })

  // The wheel needs `preventDefault`, which a passive listener may not call.
  $effect(() => {
    if (!live || !svg) return
    const el = svg
    const onWheel = (event: WheelEvent) => {
      event.preventDefault()
      const r = el.getBoundingClientRect()
      zoomAt(event.clientX - r.left, event.clientY - r.top, Math.exp(-event.deltaY * 0.0015))
    }
    el.addEventListener("wheel", onWheel, { passive: false })
    return () => el.removeEventListener("wheel", onWheel)
  })

  const pointers = new SvelteMap<number, { x: number; y: number }>()
  let travelled = 0
  let dragged = false
  let pinch = 0

  const spread = () => {
    const [a, b] = [...pointers.values()]
    return Math.hypot(a.x - b.x, a.y - b.y)
  }
  const down = (event: PointerEvent) => {
    if (!live) return
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY })
    if (pointers.size === 1) travelled = 0
    if (pointers.size === 2) pinch = spread()
  }
  const move = (event: PointerEvent) => {
    const before = pointers.get(event.pointerId)
    if (!live || !before || !svg) return
    const now = { x: event.clientX, y: event.clientY }
    pointers.set(event.pointerId, now)
    if (pointers.size === 1) {
      const dx = now.x - before.x
      const dy = now.y - before.y
      travelled += Math.abs(dx) + Math.abs(dy)
      // Below a few pixels it is still a click on a precinct, not a drag.
      if (travelled > 4) {
        if (!dragged) svg.setPointerCapture(event.pointerId)
        dragged = true
        view = { ...v, cx: v.cx - dx / v.s, cy: v.cy - dy / v.s }
      }
    } else if (pointers.size === 2) {
      const r = svg.getBoundingClientRect()
      const [a, b] = [...pointers.values()]
      const next = spread()
      if (pinch) zoomAt((a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top, next / pinch)
      pinch = next
      dragged = true
    }
  }
  const up = (event: PointerEvent) => {
    pointers.delete(event.pointerId)
    if (pointers.size < 2) pinch = 0
    // The click that ends a drag arrives after this; let it be swallowed first.
    if (!pointers.size) setTimeout(() => (dragged = false))
  }
  const swallowDragClick = (event: MouseEvent) => {
    if (!dragged) return
    event.preventDefault()
    event.stopPropagation()
  }
</script>

<!-- No margin on an interactive map: it fills a box its parent sized, and a
     margin on top of `h-full` is what made that parent scroll. -->
<figure class="not-prose {interactive ? 'flex h-full min-h-80 flex-col' : 'my-4'}">
  <div
    class="relative {interactive ? 'min-h-0 flex-1' : ''}"
    bind:clientWidth={box.w}
    bind:clientHeight={box.h}
  >
    <svg
      bind:this={svg}
      viewBox="{shown.x} {shown.y} {shown.width} {shown.height}"
      class="border border-slate-300 bg-slate-100 {interactive
        ? 'absolute inset-0 h-full w-full'
        : 'h-auto w-full'}"
      class:live
      style:touch-action={live ? "none" : undefined}
      role="group"
      aria-label={title}
      onpointerdown={down}
      onpointermove={move}
      onpointerup={up}
      onpointercancel={up}
      onclickcapture={swallowDragClick}
    >
      <g class="tiles" aria-hidden="true" transform="scale({1 / tileScale})">
        {#each tileList as t (`${t.z}/${t.x}/${t.y}`)}
          <image
            href={Router.osmTile(t.z, t.x, t.y)}
            x={t.left}
            y={t.top}
            width="256"
            height="256"
          />
        {/each}
      </g>

      {#each areas as area (area.id)}
        {#if area.href}
          <a
            href={area.href}
            aria-label={area.name}
            class="area"
            onpointerenter={() => hoverLabel && (named = area.id)}
            onpointerleave={() => hoverLabel && (named = null)}
            onfocus={() => hoverLabel && (named = area.id)}
            onblur={() => hoverLabel && (named = null)}
          >
            <title>{area.name}</title>
            <path
              d={pathOf(area.shape, f.z)}
              fill={area.fill}
              fill-opacity={area.opacity}
              fill-rule="evenodd"
            />
          </a>
        {:else}
          <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
          <path
            class="area"
            class:selectable={area.onselect}
            class:named={hoverLabel}
            role={area.onselect ? "button" : hoverLabel ? "img" : undefined}
            tabindex={area.onselect || hoverLabel ? 0 : undefined}
            aria-label={area.onselect || hoverLabel ? area.name : undefined}
            d={pathOf(area.shape, f.z)}
            fill={area.fill}
            fill-opacity={area.opacity}
            fill-rule="evenodd"
            onpointerenter={() => hoverLabel && (named = area.id)}
            onpointerleave={() => hoverLabel && (named = null)}
            onfocus={() => hoverLabel && (named = area.id)}
            onblur={() => hoverLabel && (named = null)}
            onclick={area.onselect}
            onkeydown={(event) => {
              if (area.onselect && (event.key === "Enter" || event.key === " ")) {
                event.preventDefault()
                area.onselect()
              }
            }}
          >
            <title>{area.name}</title>
          </path>
        {/if}
      {/each}

      {#each outlines as outline (outline.name)}
        <path
          class="ward-line"
          d={pathOf(outline.shape, f.z)}
          fill="none"
          stroke-width={live ? 2.5 : unit / 4}
        />
      {/each}

      <!-- A stretch of street: the road's own line, cased in white so it reads
           over whatever it runs across. The casing is drawn first and wider;
           both are the same path. -->
      {#each lines as line (line.name)}
        {@const d = pathOfLine(line.points, f.z)}
        <g class="street" role="img" aria-label={line.name}>
          <title>{line.name}</title>
          <path class="casing" {d} fill="none" stroke-width={live ? 12 : unit * 1.8} />
          <path
            class="run"
            {d}
            fill="none"
            style:stroke={line.colour}
            stroke-width={live ? 8 : unit * 1.2}
            stroke-dasharray={line.dashed
              ? live
                ? "14 12"
                : `${unit * 2} ${unit * 1.8}`
              : undefined}
            stroke-linecap={line.dashed ? "butt" : undefined}
          />
        </g>
      {/each}

      <g aria-hidden="true" class="labels" font-size={unit} stroke-width={casing}>
        {#each lines.filter((l) => l.label) as line (line.name)}
          {@const middle = line.points[Math.floor(line.points.length / 2)]}
          {@const [x, y] = project(middle, f.z)}
          <text x={x + unit} {y} dominant-baseline="central">{line.label}</text>
        {/each}
      </g>

      <!-- Labels are the link's own name in shorter form, so they are hidden
         from a screen reader, which already has the long one; and they let a
         click through to the shape underneath. -->
      <g aria-hidden="true" class="labels" font-size={unit} stroke-width={casing}>
        {#each areas.filter((a) => a.label) as area (area.id)}
          {@const [x, y] = project(labelPoint(area.shape), f.z)}
          <text {x} {y} text-anchor="middle" dominant-baseline="central">{area.label}</text>
        {/each}
      </g>

      <!-- The one name the pointer is asking for, drawn at a fixed size
           rather than the map's own `unit`, which on a small map is too small
           to read -- that being the whole reason this exists. Cased in white
           so it carries over water, street and tile alike, and
           `pointer-events: none` so it never steals the hover that produced
           it. -->
      {#if naming}
        {@const [lx, ly] = project(labelPoint(naming.shape), f.z)}
        <g class="hover-name" aria-hidden="true" font-size={nameSize}>
          <text
            x={lx}
            y={ly}
            text-anchor="middle"
            dominant-baseline="central"
            stroke-width={nameSize / 4}
            class="casing">{naming.label ?? naming.name}</text
          >
          <text x={lx} y={ly} text-anchor="middle" dominant-baseline="central">
            {naming.label ?? naming.name}
          </text>
        </g>
      {/if}

      <!-- A pin is a link or a button where it is given one, so a place on the
           map is reachable the way a shape is: `<a>` inside an SVG is a link
           before anything hydrates, for a keyboard and a screen reader as
           much as a mouse. Its label is the name in shorter form and is
           hidden from a screen reader, which has the long one from the pin
           itself; it sits on whichever side of the pin has more of the frame,
           so it never runs off the edge it is nearest. -->
      {#each markers as marker (`${marker.lon},${marker.lat}`)}
        {@const [x, y] = project([marker.lon, marker.lat], f.z)}
        {@const before = x > f.x + f.width / 2}
        {#snippet pin()}
          <title>{marker.name}</title>
          <circle cx={x} cy={y} r={unit / 2.2} stroke-width={unit / 6} />
          {#if marker.label}
            <text
              x={before ? x - unit : x + unit}
              {y}
              text-anchor={before ? "end" : "start"}
              dominant-baseline="central"
              font-size={unit}
              aria-hidden="true">{marker.label}</text
            >
          {/if}
        {/snippet}
        {#if marker.href}
          <a
            class="marker"
            href={marker.href}
            aria-label={marker.external ? `${marker.name}, opens in a new tab` : marker.name}
            target={marker.external ? "_blank" : undefined}
            rel={marker.external ? "external noopener noreferrer" : undefined}
          >
            {@render pin()}
          </a>
        {:else if marker.onselect}
          <g
            class="marker selectable"
            role="button"
            tabindex="0"
            aria-label={marker.name}
            onclick={marker.onselect}
            onkeydown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault()
                marker.onselect?.()
              }
            }}
          >
            {@render pin()}
          </g>
        {:else}
          <g class="marker" role="img" aria-label={marker.name}>
            {@render pin()}
          </g>
        {/if}
      {/each}
    </svg>
    {#if live}
      <div
        class="absolute top-2 right-2 flex flex-col overflow-hidden rounded border border-slate-300 bg-white shadow-sm"
      >
        <button
          type="button"
          class="h-8 w-8 cursor-pointer text-lg leading-none text-slate-700 hover:bg-slate-100"
          aria-label="Zoom in"
          onclick={() => zoomBy(1.6)}>+</button
        >
        <button
          type="button"
          class="h-8 w-8 cursor-pointer border-t border-slate-300 text-lg leading-none text-slate-700 hover:bg-slate-100"
          aria-label="Zoom out"
          onclick={() => zoomBy(1 / 1.6)}>&minus;</button
        >
      </div>
    {/if}
  </div>
  <figcaption class="mt-1 text-xs text-slate-500">
    {caption ? `${caption} ` : ""}Street map &copy;
    <a
      class="underline hover:text-slate-900"
      href={Router.osmCopyright()}
      target="_blank"
      rel="external noopener noreferrer">OpenStreetMap contributors</a
    >.
  </figcaption>
</figure>

<style>
  /* The street map is drawn in its own colours, under shapes as under pins:
     a park that is green and a school that is not are what a reader is
     reading the map for, and greying them to let our own drawing stand out
     spends the city to flatter the shape on top of it. The shapes carry
     their own opacity, which is what keeps both readable. */
  .selectable {
    cursor: pointer;
  }
  .selectable:hover,
  .selectable:focus-visible {
    fill-opacity: 0.85;
  }
  /* The browser's own focus ring on an SVG shape is its bounding box, a
     rectangle round a precinct that is anything but; a click focuses the
     shape too, so `:focus` and not just `:focus-visible`. The keyboard gets
     the stroke below instead, held at screen pixels so it does not swell as
     a live map zooms in. */
  .selectable:focus {
    outline: none;
  }
  .selectable:focus-visible {
    stroke: #0f172a;
    stroke-width: 3;
    vector-effect: non-scaling-stroke;
  }
  .area,
  .area path {
    stroke: white;
    stroke-width: 1.5;
    transition: fill-opacity 120ms;
  }
  .live path {
    vector-effect: non-scaling-stroke;
  }
  /* An SVG link is a shape or a pin, not a word. `main a` underlines every
     link on the site so that none of them hides in prose, and SVG `<text>`
     honours text-decoration like any other text -- which would rule a line
     under a marker's label. */
  a.area,
  a.marker {
    text-decoration-line: none;
  }
  a.area:hover path,
  a.area:focus-visible path {
    fill-opacity: 0.85;
  }
  a.area:focus-visible {
    outline: none;
  }
  a.area:focus-visible path {
    stroke: #0f172a;
    stroke-width: 3;
  }
  /* A plain area with `hoverLabel` is not a link and goes nowhere, so it gets
     the fill change but not the pointer: there is nothing to click. */
  .area.named:hover,
  .area.named:focus-visible {
    fill-opacity: 0.85;
  }
  .area.named:focus-visible {
    outline: none;
    stroke: #0f172a;
    stroke-width: 3;
  }
  .hover-name {
    pointer-events: none;
  }
  .hover-name text {
    fill: #0f172a;
    font-weight: 600;
    paint-order: stroke;
  }
  .hover-name .casing {
    stroke: white;
    stroke-linejoin: round;
  }
  .ward-line {
    stroke: #0f172a;
    pointer-events: none;
  }
  .street path {
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .street .casing {
    stroke: white;
    opacity: 0.9;
  }
  .street .run {
    stroke: #dc2626;
  }
  .labels text {
    fill: #0f172a;
    font-weight: 600;
    paint-order: stroke;
    stroke: white;
    pointer-events: none;
  }
  .marker circle {
    fill: #dc2626;
    stroke: white;
  }
  /* A pin's own label is read over whatever the street map has under it, so
     it carries a white outline, as a shape's label does. */
  .marker text {
    fill: #0f172a;
    font-weight: 600;
    paint-order: stroke;
    stroke: white;
    stroke-width: 3px;
    pointer-events: none;
  }
  a.marker,
  .marker.selectable {
    cursor: pointer;
  }
  a.marker:hover circle,
  a.marker:focus-visible circle,
  .marker.selectable:hover circle,
  .marker.selectable:focus-visible circle {
    fill: #991b1b;
  }
  a.marker:focus-visible,
  .marker.selectable:focus-visible {
    outline: none;
  }
  a.marker:focus-visible circle,
  .marker.selectable:focus-visible circle {
    stroke: #0f172a;
    stroke-width: 3;
  }
</style>
