import type { PageLoad } from "./$types"

/** The agenda prints a sentence; the title names the grant and its winner. */
export const load: PageLoad = () => ({
  item: { title: "Cogswell Club Grant, Community Action" },
})
