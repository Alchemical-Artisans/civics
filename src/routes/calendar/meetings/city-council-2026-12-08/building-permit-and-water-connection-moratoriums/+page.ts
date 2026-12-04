import type { PageLoad } from "./$types"

/**
 * The agenda gives a sentence; the title names the two moratoriums it asks
 * the Council to discuss. Nothing else on the site takes up a moratorium on
 * building permits or water connections, so it is not a project.
 */
export const load: PageLoad = () => ({
  item: { title: "Moratoriums on Building Permits and Water Connections" },
})
