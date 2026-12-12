import type { PageLoad } from "./$types"

/**
 * The agenda's own name for the item, as printed on the bullet -- the same
 * item, and so the same slug, as on the council's agenda of 27 October.
 */
export const load: PageLoad = () => ({
  item: { title: "Hunking Family Feedback Survey" },
})
