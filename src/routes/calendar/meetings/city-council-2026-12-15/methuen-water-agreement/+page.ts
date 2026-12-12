import type { PageLoad } from "./$types"

/** The agenda prints a sentence; the title names the agreement and the other party to it. */
export const load: PageLoad = () => ({
  item: { title: "Intermunicipal Agreement, City of Methuen" },
})
