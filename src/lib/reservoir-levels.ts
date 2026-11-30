/**
 * The reservoir elevations the Water Department publishes, as
 * `npm run reservoirs:update` records them in `data/reservoir-levels.json`.
 *
 * **Every figure here is one the city printed as a number** -- a data label on
 * its levels sheet or a row of the sheet's table -- unlike `kenoza-levels.ts`,
 * which is read off a picture. See `scripts/lib/reservoir-levels.mjs` for how
 * a sheet is read and what makes a run stop rather than guess.
 *
 * Feet below full is the one derived figure, and it is the sheet's own: its
 * table prints the column, and the subtraction reproduces every row of it,
 * which the scrape checks. It is what lets four reservoirs share one axis --
 * their elevations sit on gauge datums 40 to 150 feet apart -- but it is not
 * how much water is left, and the sheet says so: "Water surface elevations do
 * not represent water depths or remaining storage volumes." A foot off
 * Millvale is not a foot off Kenoza.
 */
import data from "$lib/data/reservoir-levels.json"

export type Reservoir = keyof typeof data.full

export type ReservoirReading = {
  reservoir: Reservoir
  date: string
  elevation: number
  /** Feet under the reservoir's full elevation: the sheet's "Feet Below Full". */
  below: number
  /** The sheet that printed it. */
  sheet: string
}

/**
 * Charted in this order, which fixes each reservoir's colour: Kenoza, the
 * terminal reservoir whose level the city's drought stages are defined by,
 * first; then the two pumped into it; Round Pond, which drains into it and is
 * in no table, last.
 */
export const RESERVOIRS: Reservoir[] = [
  "Kenoza Lake",
  "Millvale Reservoir",
  "Crystal Lake",
  "Round Pond",
]

export const FULL_ELEVATION = data.full as Record<Reservoir, number>

/** Rounded to the sheet's tenth of a foot, so 114.5 - 96.7 is 17.8 and not 17.799999. */
const tenth = (n: number) => Math.round(n * 10) / 10

export const RESERVOIR_READINGS: ReservoirReading[] = data.readings.map((r) => ({
  ...r,
  reservoir: r.reservoir as Reservoir,
  below: tenth(FULL_ELEVATION[r.reservoir as Reservoir] - r.elevation),
}))

/** The status page the sheets hang off, and the newest sheet, for the citation. */
export const RESERVOIR_SOURCE = {
  page: data.page,
  latest: data.sheets.reduce((a, b) => (b.updated > a.updated ? b : a)),
}
