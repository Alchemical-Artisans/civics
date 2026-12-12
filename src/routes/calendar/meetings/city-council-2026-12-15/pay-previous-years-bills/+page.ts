import type { PageLoad } from "./$types"

/**
 * The Mayor's own subject line, "FY25 Bills", which is the title the same kind
 * of order carries on earlier sittings. The four invoice pages behind it are
 * not excerpted; the city's full file, linked from the sitting, carries them.
 */
export const load: PageLoad = () => ({
  item: { title: "FY25 Bills" },
})
