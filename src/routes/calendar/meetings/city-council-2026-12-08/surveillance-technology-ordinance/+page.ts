import type { PageLoad } from "./$types"

/**
 * The agenda's own name for the ordinance, "Surveillance Technology
 * Systems", which is also the Mayor's subject line; `wide` is not set, the
 * page being prose and lists.
 */
export const load: PageLoad = () => ({
  item: { title: "Surveillance Technology Systems Ordinance" },
})
