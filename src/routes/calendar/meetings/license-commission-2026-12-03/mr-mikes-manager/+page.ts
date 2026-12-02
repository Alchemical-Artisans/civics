import type { PageLoad } from "./$types"

/**
 * Agenda items 7.5 and 9.2: one change of manager, taken under the Common
 * Victualler licence and again under the alcohol licence the ABCC has to
 * approve, so listed twice. One matter, one page, linked from both entries,
 * as amvets-manager was on November 30.
 */
export const load: PageLoad = () => ({
  item: { title: "Mr. Mike's Restaurant & Lounge – Change of Manager" },
})
