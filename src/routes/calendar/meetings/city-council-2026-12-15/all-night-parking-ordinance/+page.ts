import type { PageLoad } from "./$types"

/**
 * The same matter, title and slug as on 29 September, 20 October and 1
 * December; tonight is the order of 1 December back from its ten days on
 * file. Its text is the same, so the diff is drawn from 1 December's
 * transcription rather than a second copy of it.
 *
 * `wide` for the diff.
 */
export const load: PageLoad = () => ({
  item: { title: "All-Night Parking Ordinance" },
  wide: true,
})
