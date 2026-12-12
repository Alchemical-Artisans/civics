import type { PageLoad } from "./$types"

/**
 * The agenda prints the Planning Board's stock heading, "Amend Chapter 255
 * Zoning Ordinance and Zoning Map"; the title and the directory are the City
 * Council's agenda of 22 September's own, where the matter began, so a reader
 * following one to the other gets the same word for it.
 */
export const load: PageLoad = () => ({
  item: { title: "Marijuana Overlay District Consolidation" },
})
