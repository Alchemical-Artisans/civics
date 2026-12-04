import type { PageLoad } from "./$types"

/**
 * The title the same petition carries on 17 November, where the hearing was
 * set. The petition itself, transcribed here, places the pole at 400 Main
 * Street, which resolves to the building, so the map is centred there.
 */
export const load: PageLoad = () => ({
  item: { title: "Joint Pole Location, Main St" },
})
