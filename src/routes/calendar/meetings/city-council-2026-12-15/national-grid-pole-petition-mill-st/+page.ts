import type { PageLoad } from "./$types"

/** The petition's own heading cut to the street it is about. */
export const load: PageLoad = () => ({
  item: { title: "Joint Pole Location, Mill St" },
})
