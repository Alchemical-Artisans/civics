import type { PageLoad } from "./$types"

/**
 * Named the way this board's other items are, address then applicant, and not
 * `mariams-cottage-special-permit` as the Council's pages are: this is the
 * variance, a different decision on the same bed and breakfast. The two are
 * joined by the project instead. The applicant's counsel told the Council on
 * 18 August 2026 that the Yamins would meet the owner occupancy requirement
 * "unless and until they have obtained a validly issued variance from the
 * Haverhill Board of Appeals" -- the variance this item asks for.
 */
export const load: PageLoad = () => ({
  item: { title: "421 East Broadway – Maryam Salehi-Ala" },
})
