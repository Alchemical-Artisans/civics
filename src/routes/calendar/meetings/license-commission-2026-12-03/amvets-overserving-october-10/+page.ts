import type { PageLoad } from "./$types"

/**
 * Named for the incident's date: AMVETS had a show cause hearing on November 5
 * over another night's possible overserving (September 18), written up there
 * as amvets-overserving.
 */
export const load: PageLoad = () => ({
  item: { title: "AMVETS – Possible Overserving, October 10, 2026" },
})
