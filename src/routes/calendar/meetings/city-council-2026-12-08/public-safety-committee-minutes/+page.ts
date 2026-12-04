import type { PageLoad } from "./$types"

/**
 * The agenda gives the item a sentence; the title names the document it
 * submits. The minutes head themselves "Public Safety Subcommittee meeting"
 * and the letter says "Public Safety meeting", so the title takes the shorter
 * name the agenda's own item uses for the body.
 */
export const load: PageLoad = () => ({
  item: { title: "Public Safety Committee Minutes, November 12, 2026" },
})
