import type { PageLoad } from "./$types"

/**
 * The street and what the ordinance does, the form the Council's other
 * parking ordinances take. The memo's subject line carries the handicap
 * parking request's own number, wrapped for its permit record.
 */
export const load: PageLoad = () => ({
  item: { title: "241 Washington St – No Parking Ordinance" },
})
