/**
 * The reservoir elevations the Water Department began publishing during the
 * water supply emergency.
 *
 * **Where they are.** The city's "Water Supply Emergency: Current Status,
 * Projects" page links a one-page PDF, "View Current Reservoir Levels", which
 * the page calls an interactive dashboard and which is in fact an Excel sheet
 * printed to PDF: a small line chart for each of Kenoza Lake, Crystal Lake,
 * Millvale Reservoir and Round Pond, and under them a table of the latest
 * reading. Each issue is a new file under a new address, named for the day it
 * was made (`20261130_daily-levels-website-dashboard-landscape.pdf`), so the
 * page is what is watched and the PDF is whatever it links today.
 *
 * **Every reading is printed as a number, so nothing is read off a picture.**
 * Excel labels each marker with its value, and the PDF keeps those labels as
 * text. The first sheet carried two readings a reservoir, 19 and 24 November,
 * joined by a straight line with no marker between -- the line is Excel
 * drawing across days nobody measured, not a series. So the chart's labels are
 * read rather than its lines: `pdftotext -bbox` gives each word's box, a label
 * is matched to the date under it on the axis, and the table is read beside
 * them as a check. Kenoza's reading on the table's date must be the reading on
 * Kenoza's chart for that date; where it is not, the run stops rather than
 * guess which the city meant.
 *
 * **What makes a label a reading rather than an axis tick** is that ticks
 * stand in a right-aligned column at the plot's left edge, five or more
 * sharing one right edge, where a date carries at most two labels, its reading
 * and the full level.
 *
 * **Full elevation is a fixed fact about each reservoir**, printed on every
 * sheet as a dashed line and in the table, and it is what tells the two
 * labels over a date apart: the one equal to the full level is the full line.
 * `FULL` is that fact as the first sheet printed it, and a run that finds a
 * different figure stops, since a reservoir's spillway does not move and a
 * sheet saying it did needs a person.
 */
/** The few entities an address or a `pdftotext` word carries. */
import { cityFileUrl } from "./haverhill.mjs"

const decodeEntities = (s) =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")

export const STATUS_PAGE =
  "https://www.haverhillma.gov/living-here/waterwastewater-services/water-supply-emergency-current-status-projects"

/** Full elevation, feet, as the sheet of 30 November 2026 prints it. Round Pond is in no table, only its chart. */
export const FULL = {
  "Kenoza Lake": 114.5,
  "Crystal Lake": 151.1,
  "Millvale Reservoir": 44.7,
  "Round Pond": 151.7,
}

/**
 * The sheet's names for a reservoir, to ours. Crystal Lake's chart is titled
 * "Crytal Lake" on the first sheet; it is matched rather than corrected, and
 * the name used everywhere else is the table's.
 */
const NAMES = [
  [/^Kenoza\b/, "Kenoza Lake"],
  [/^Cr(?:y|ys)?tal\b/, "Crystal Lake"],
  [/^Millvale\b/, "Millvale Reservoir"],
  [/^Round\s*Pond/, "Round Pond"],
]
const reservoirOf = (text) => NAMES.find(([re]) => re.test(text))?.[1]

/**
 * The PDF the status page links as the current levels, or null. Absolute,
 * since the page has linked it root-relative since December 2026.
 */
export function levelsPdfUrl(html, base = STATUS_PAGE) {
  const hrefs = [...html.matchAll(/href="([^"]+\.pdf)"/gi)].map((m) => decodeEntities(m[1]))
  return cityFileUrl(
    hrefs.find((h) => /daily-levels/i.test(h)),
    base,
  )
}

/** Every word of `pdftotext -bbox` output, with its box. */
export function bboxWords(html) {
  return [
    ...html.matchAll(
      /<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">([^<]*)<\/word>/g,
    ),
  ].map((m) => {
    const [x0, y0, x1, y1] = m.slice(1, 5).map(Number)
    return { x0, y0, x1, y1, cx: (x0 + x1) / 2, text: decodeEntities(m[5]) }
  })
}

/**
 * Words run together into lines: the same baseline, and no gap wider than a
 * couple of spaces. The gap matters -- Millvale's and Round Pond's titles sit
 * on one baseline side by side, and the table's columns on another.
 */
function lines(words) {
  const sorted = [...words].sort((a, b) => a.y0 - b.y0 || a.x0 - b.x0)
  const out = []
  for (const w of sorted) {
    const line = out.find((l) => Math.abs(l.y0 - w.y0) < 1.5 && w.x0 - l.x1 < 15 && w.x0 >= l.x0)
    if (line) {
      line.words.push(w)
      line.x1 = w.x1
      line.text += ` ${w.text}`
    } else out.push({ y0: w.y0, x0: w.x0, x1: w.x1, cx: 0, text: w.text, words: [w] })
  }
  for (const l of out) l.cx = (l.x0 + l.x1) / 2
  return out
}

const NUMBER = /^\d+(?:\.\d+)?$/
const DATE = /^(\d{1,2})\/(\d{1,2})$/
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

const iso = (y, m, d) => `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`
const dayNumber = (date) => Date.parse(`${date}T00:00:00Z`) / 86_400_000
const fromDayNumber = (n) => new Date(n * 86_400_000).toISOString().slice(0, 10)

/**
 * One sheet read: the day the table says it was last updated, the table's
 * rows, and every reading labelled on a chart.
 *
 * Throws where the sheet does not read the way the first one did -- a missing
 * date, a label that sits between two days, a full level that moved, a table
 * disagreeing with its own chart -- since each of those is a sheet a person
 * should look at, and a quiet best guess would be a figure on the page the
 * city never published.
 */
export function parseSheet(words) {
  const all = lines(words)

  const stamp = all.find((l) => /^Last updated:?$/i.test(l.text))
  const stated = all.find(
    (l) => stamp && Math.abs(l.y0 - stamp.y0) < 2 && /\b\d{4}$/.test(l.text) && l !== stamp,
  )
  const when = stated?.text.match(/([A-Z][a-z]+) (\d{1,2}), (\d{4})$/)
  if (!when || !MONTHS.includes(when[1]))
    throw new Error(`no "Last updated" date on the sheet (${stated?.text ?? "nothing beside it"})`)
  const updated = iso(Number(when[3]), MONTHS.indexOf(when[1]) + 1, Number(when[2]))

  // The table: every line under the stamp whose first words name a reservoir
  // and whose next three are figures.
  const table = {}
  const tableWords = words.filter((w) => w.y0 > stamp.y0 + 2)
  const rows = new Map()
  for (const w of tableWords) {
    const key = [...rows.keys()].find((y) => Math.abs(y - w.y0) < 1.5) ?? w.y0
    rows.set(key, [...(rows.get(key) ?? []), w])
  }
  for (const all of rows.values()) {
    all.sort((a, b) => a.x0 - b.x0)
    // The sheet of 1 December 2026 added a fourth column, "Measured", a date
    // per row ("December 1, 2026"). Its day and year are figures too, so the
    // row is cut at the month and the date read on its own.
    const month = all.findIndex((w) => MONTHS.includes(w.text))
    const row = month < 0 ? all : all.slice(0, month)
    const name = row
      .filter((w) => !NUMBER.test(w.text))
      .map((w) => w.text)
      .join(" ")
    const figures = row.filter((w) => NUMBER.test(w.text)).map((w) => Number(w.text))
    const reservoir = reservoirOf(name)
    if (!reservoir || figures.length !== 3) continue
    const [current, full, below] = figures
    let measured
    if (month >= 0) {
      const m = all
        .slice(month)
        .map((w) => w.text)
        .join(" ")
        .match(/^([A-Z][a-z]+) (\d{1,2}), (\d{4})$/)
      if (!m) throw new Error(`${reservoir}: the measured date does not read as one`)
      measured = iso(Number(m[3]), MONTHS.indexOf(m[1]) + 1, Number(m[2]))
    }
    table[reservoir] = { current, full, below, ...(measured && { measured }) }
  }
  if (!Object.keys(table).length) throw new Error("no table of current elevations on the sheet")

  // The charts: a title per panel, every word above the footnote belonging to
  // the panel whose title is nearest above it and nearest across.
  const footnote = all.find((l) => /do not represent water depths/i.test(l.text))
  const bottom = footnote?.y0 ?? stamp.y0
  const titles = all
    .filter((l) => /Elevation$/.test(l.text) && reservoirOf(l.text))
    .map((l) => ({ ...l, reservoir: reservoirOf(l.text) }))
  const panelOf = (w) => {
    const above = titles.filter((t) => t.y0 <= w.y0 + 1)
    if (!above.length) return undefined
    const across = Math.min(...above.map((t) => Math.abs(t.cx - w.cx)))
    const column = above.filter((t) => Math.abs(t.cx - w.cx) - across < 60)
    return column.sort((a, b) => b.y0 - a.y0)[0]
  }

  const readings = []
  for (const title of titles) {
    const mine = words.filter((w) => w.y0 > title.y0 + 2 && w.y0 < bottom && panelOf(w) === title)
    const reservoir = title.reservoir
    const full = FULL[reservoir]
    if (table[reservoir] && table[reservoir].full !== full)
      throw new Error(`${reservoir}'s full elevation is ${table[reservoir].full}, not ${full}`)

    const dates = mine
      .filter((w) => DATE.test(w.text))
      .map((w) => {
        const [, m, d] = w.text.match(DATE).map(Number)
        // A sheet issued in January can still chart late December.
        const year = Number(updated.slice(0, 4)) - (m > Number(updated.slice(5, 7)) ? 1 : 0)
        return { cx: w.cx, day: dayNumber(iso(year, m, d)) }
      })
    if (!dates.length) throw new Error(`${reservoir}'s chart has no dates on its axis`)

    // Axis ticks: a column of figures sharing one right edge.
    const numbers = mine.filter((w) => NUMBER.test(w.text))
    const isTick = (w) => numbers.filter((o) => Math.abs(o.x1 - w.x1) < 0.6).length >= 4
    const labels = numbers.filter((w) => !isTick(w))

    // Where on the axis a day falls: fitted through every date the axis
    // prints, so a label is read against the axis rather than the nearest
    // word. With a single date there is nothing to fit, and a label belongs
    // to it only if it stands over it.
    let dayAt
    let nearest
    let spacing
    if (dates.length === 1) {
      spacing = 40
      dayAt = (cx) => (Math.abs(cx - dates[0].cx) < spacing / 2 ? dates[0].day : NaN)
      nearest = () => dates[0].day
    } else {
      const n = dates.length
      const mx = dates.reduce((s, d) => s + d.cx, 0) / n
      const my = dates.reduce((s, d) => s + d.day, 0) / n
      const slope =
        dates.reduce((s, d) => s + (d.cx - mx) * (d.day - my), 0) /
        dates.reduce((s, d) => s + (d.cx - mx) ** 2, 0)
      spacing = 1 / slope
      dayAt = (cx) => {
        const exact = my + (cx - mx) * slope
        return Math.abs(exact - Math.round(exact)) < 0.3 ? Math.round(exact) : NaN
      }
      nearest = (cx) => Math.round(my + (cx - mx) * slope)
    }

    // Excel nudges a label sideways when it would collide with its
    // neighbour: on the sheet of 1 December 2026 Crystal Lake's 144.8 stands
    // a third of a day right of 12/1, beside 30 November's 145.0 at nearly
    // the same height. A label off the axis is taken only where the table,
    // read independently, states that very figure for the nearest day --
    // otherwise it is still a sheet a person should look at.
    const vouched = (w) => {
      const row = table[reservoir]
      const day = nearest(w.cx)
      return row && row.current === Number(w.text) && dayNumber(row.measured ?? updated) === day
        ? day
        : NaN
    }

    const byDay = new Map()
    for (const w of labels) {
      let day = dayAt(w.cx)
      if (Number.isNaN(day)) day = vouched(w)
      if (Number.isNaN(day))
        throw new Error(`${reservoir}: the label ${w.text} does not stand over a date on the axis`)
      byDay.set(day, [...(byDay.get(day) ?? []), Number(w.text)])
    }
    for (const [day, values] of [...byDay].sort(([a], [b]) => a - b)) {
      const others = values.filter((v) => v !== full)
      const atFull = values.length - others.length
      if (others.length > 1)
        throw new Error(`${reservoir}: ${values.join(" and ")} both on ${fromDayNumber(day)}`)
      // Two labels both at the full level: the reservoir is full. One alone is
      // the full line with no reading that day.
      const elevation = others[0] ?? (atFull >= 2 ? full : undefined)
      if (elevation !== undefined) readings.push({ reservoir, date: fromDayNumber(day), elevation })
    }
  }

  for (const [reservoir, row] of Object.entries(table)) {
    // A row that says when it was measured is that day's reading; one that
    // does not is the day the sheet was last updated.
    const date = row.measured ?? updated
    const charted = readings.find((r) => r.reservoir === reservoir && r.date === date)
    if (charted && charted.elevation !== row.current)
      throw new Error(
        `${reservoir}: the table says ${row.current} on ${date}, the chart ${charted.elevation}`,
      )
    // A table row with no chart reading for its day still states one.
    if (!charted) readings.push({ reservoir, date, elevation: row.current })
    if (Math.abs(row.full - row.current - row.below) > 0.051)
      throw new Error(`${reservoir}: ${row.full} - ${row.current} is not ${row.below}`)
  }

  readings.sort((a, b) => a.reservoir.localeCompare(b.reservoir) || a.date.localeCompare(b.date))
  return { updated, table, readings }
}

/**
 * Fold one sheet into the stored record.
 *
 * A reading is a reservoir on a day, and is never removed: a later sheet that
 * charts a shorter window has not taken back what an earlier one said. Where
 * a later sheet prints a different figure for a day already held, the later
 * one is kept and the change returned, for the run to print -- the city
 * correcting its own reading is something a person should know happened.
 */
export function mergeReadings(stored, sheet, { url, fetched }) {
  const readings = new Map(stored.readings.map((r) => [`${r.reservoir}|${r.date}`, r]))
  const revised = []
  const added = []
  for (const r of sheet.readings) {
    const key = `${r.reservoir}|${r.date}`
    const was = readings.get(key)
    if (was?.elevation === r.elevation) continue
    if (was) revised.push({ ...r, was: was.elevation })
    else added.push(r)
    readings.set(key, { ...r, sheet: url })
  }
  const sheets = stored.sheets.some((s) => s.url === url)
    ? stored.sheets
    : [...stored.sheets, { url, updated: sheet.updated, fetched }]
  return {
    record: {
      page: STATUS_PAGE,
      full: FULL,
      sheets,
      readings: [...readings.values()].sort(
        (a, b) => a.reservoir.localeCompare(b.reservoir) || a.date.localeCompare(b.date),
      ),
    },
    added,
    revised,
  }
}
