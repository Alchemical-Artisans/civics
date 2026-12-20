/**
 * Haverhill's wards and precincts: MassGIS's shapes, by way of
 * `npm run precincts:update`, and the colour each ward is drawn in.
 *
 * Here rather than beside the 2026 State Election because the lines are the
 * city's and outlast any one election -- `/map` draws them for their own sake,
 * and the election project re-exports them.
 */
import precinctData from "$lib/data/precincts.json"
import { COLOURS } from "$lib/chart-colours"
import { contains, type LonLat } from "$lib/map"

/** A precinct's shape and districts, from MassGIS by way of `npm run precincts:update`. */
export interface Precinct {
  id: string
  ward: number
  precinct: string
  population: number
  districts: Districts
  shape: Shape
  subprecincts: { id: string; districts: Districts; shape: Shape }[]
}

/** The district names MassGIS gives, e.g. `"3rd Essex"` or `"Fifth District"`. */
export interface Districts {
  congress: string
  council: string
  senate: string
  house: string
}

/** GeoJSON MultiPolygon coordinates: polygons of rings of `[lon, lat]`. */
export type Shape = number[][][][]

export const PRECINCTS = precinctData.precincts as Precinct[]
export const WARDS = precinctData.wards as { ward: number; shape: Shape }[]
export const PRECINCT_SOURCE = precinctData.source

/**
 * A colour per ward, so the precincts read as seven groups before a reader
 * has found a single number on the map. The chart sequence, since it is the
 * one set of colours on the site already checked for telling apart.
 *
 * Not simply the first seven: the seventh is a second blue, and Ward 7 shares
 * a long border with Ward 1's. Ochre is the sequence's furthest from all six
 * of its neighbours' colours. Here rather than beside one map because the
 * project's map and the front page's card draw the same city and should not
 * colour it two ways.
 */
const WARD_COLOURS = [0, 1, 2, 3, 4, 5, 11].map((i) => COLOURS[i])
export const wardColour = (ward: number) => WARD_COLOURS[ward - 1]

/** "Ward 1, Precinct 2", for a precinct id. */
export function precinctName(id: string): string {
  const [ward, precinct] = id.split("-")
  return `Ward ${ward}, Precinct ${precinct}`
}

/**
 * The precinct a point lies in, and the sub-precinct where it lies in one --
 * what a search on `/map` answers with. `null` outside the city's lines.
 */
export function precinctAt(point: LonLat): { precinct: Precinct; subprecinct?: string } | null {
  const precinct = PRECINCTS.find((p) => contains(p.shape, point))
  if (!precinct) return null
  const sub = precinct.subprecincts.find((s) => contains(s.shape, point))
  return { precinct, subprecinct: sub?.id }
}
