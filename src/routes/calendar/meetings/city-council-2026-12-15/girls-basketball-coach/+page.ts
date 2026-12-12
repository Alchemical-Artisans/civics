import type { PageLoad } from "./$types"

/** The agenda prints a sentence; the title names the post the person introduced holds. */
export const load: PageLoad = () => ({
  item: { title: "Haverhill High School Girls' Basketball Coach" },
})
