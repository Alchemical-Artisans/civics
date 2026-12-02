import type { PageLoad } from "./$types"

/**
 * The same application the Commission had on November 5 (7.3 there), back
 * with nothing on this agenda saying why; named as it was then so the two
 * pages read as one matter.
 */
export const load: PageLoad = () => ({
  item: { title: "Target Store T-2325 – Change of Manager" },
})
