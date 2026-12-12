import type { PageLoad } from "./$types"

/** The order's own heading, less its sum. */
export const load: PageLoad = () => ({
  item: { title: "Fire Department Bonds" },
})
