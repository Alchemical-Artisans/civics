import type { PageLoad } from "./$types"

/** The petition's subject cut to the street it is about. */
export const load: PageLoad = () => ({
  item: { title: "Underground Facilities, River St" },
})
