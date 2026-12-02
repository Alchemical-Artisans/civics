import type { PageLoad } from "./$types"

/**
 * Agenda items 7.6 and 9.3: one change of Sunday hours, under the Common
 * Victualler licence and again under the alcohol licence, so listed twice.
 * One page, linked from both entries.
 */
export const load: PageLoad = () => ({
  item: { title: "Academy Lanes – Change of Sunday Hours" },
})
