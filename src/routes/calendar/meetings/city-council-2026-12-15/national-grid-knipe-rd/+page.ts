import type { PageLoad } from "./$types"

/**
 * One page for agenda items 12.4 and 12.5: National Grid and Verizon's joint
 * pole, and National Grid's underground primary from that same pole, under
 * one work request, WR# 31303088, for one new service at 15 Knipe Road. Two
 * petitions because they are two kinds of grant, but one piece of work; each
 * agenda line keeps its own link text on the meeting page.
 */
export const load: PageLoad = () => ({
  item: { title: "Knipe Rd Pole and Underground Facilities" },
})
