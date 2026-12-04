import type { PageLoad } from "./$types"

/**
 * The agenda gives a sentence; the title names what is granted, to whom and
 * where. The well this easement serves is the New Drinking Water Source
 * project, so the agenda's line opens it there.
 */
export const load: PageLoad = () => ({
  item: { title: "Easement to National Grid, 309 East Broadway" },
})
