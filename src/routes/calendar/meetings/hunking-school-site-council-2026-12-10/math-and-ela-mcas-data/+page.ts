import type { PageLoad } from "./$types"

/**
 * The agenda's own name for the item, as printed on the bullet. The document
 * under it is a hyperlink in the original whose address the scan does not
 * show, so it is transcribed as text.
 */
export const load: PageLoad = () => ({
  item: { title: "Math and ELA MCAS Data" },
})
