import type { PageLoad } from "./$types"

/**
 * The title the same petition carries on 17 November, where the hearing was
 * set. The petition places the pole by its distance from Broadway, which no
 * lookup turns into a point, so there is no map.
 */
export const load: PageLoad = () => ({
  item: { title: "Joint Pole Location, Oak Terrace" },
})
