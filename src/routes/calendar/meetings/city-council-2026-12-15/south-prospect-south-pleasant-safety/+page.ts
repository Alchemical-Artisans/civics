import type { PageLoad } from "./$types"

/** The agenda prints a sentence; the title names the subject and the intersection. */
export const load: PageLoad = () => ({
  item: { title: "Public Safety, South Prospect St and South Pleasant St" },
})
