import type { PageLoad } from "./$types"

/**
 * The agenda gives a sentence; the title names the two things it asks after.
 *
 * Not put on a project. The 14 July report opens the Infrastructure Risk
 * Assessment, which is a study rather than this repair, and the South Mill
 * Street pumping station and force main orders of August and September may
 * be the "permanent force-main replacement and pumping station improvements"
 * asked after here, but nothing read for this page says so -- the same
 * judgement the 30 June declaration's page makes.
 */
export const load: PageLoad = () => ({
  item: { title: "Wastewater Bypass and Force Main Update" },
})
