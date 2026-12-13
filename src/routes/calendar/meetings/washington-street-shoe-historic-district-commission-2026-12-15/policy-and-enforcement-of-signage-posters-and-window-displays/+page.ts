import type { PageLoad } from "./$types"

/**
 * The line the agenda indents under "-Follow-up with Building Commissioner
 * findings:", as printed. The directory takes the slug the same matter has on
 * the sitting of 19 November, where it was New Business and printed without
 * "in District", so a reader following one to the other finds the same word.
 */
export const load: PageLoad = () => ({
  item: { title: "Policy and Enforcement of Signage, posters and window displays in District" },
})
