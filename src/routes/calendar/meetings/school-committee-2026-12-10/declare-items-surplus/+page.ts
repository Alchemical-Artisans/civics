import type { PageLoad } from "./$types"

/**
 * The agenda's phrase cut to the matter, the way the October sitting's item
 * of the same name is: "Superintendent's Recommendation to declare items
 * surplus and dispose of in accordance with city ordinances as indicated in
 * the agenda material" is who is recommending it and what the Committee may
 * do about it; declaring the items surplus is what it is about.
 *
 * The portfolio attaches two lists and both are transcribed, one item, one
 * page, as in October:
 *
 * - The Consentino music room's surplus form, filled in by hand and signed by
 *   the Curriculum Supervisor for K-12 Fine & Performing Arts. The signature
 *   above the title cannot be read and is not given. Spellings are the
 *   writer's -- "obselete" twice -- and so are the capitals, which the hand
 *   uses for some rows' first word and not others. The fifteen pages after it
 *   are photographs of the equipment, each headed by its file name; there is
 *   nothing in a photograph to transcribe, so they are linked with the form.
 * - The district's technology list, four landscape pages of devices with
 *   condition notes and serial numbers, kept as `technology.ts` for the
 *   reasons that file gives.
 *
 * The list prints no heading, so its table's caption, "Technology", is a
 * handle of ours rather than the city's word.
 *
 * `wide` for the technology list, five columns, one of them running to
 * hundreds of serials a row.
 */
export const load: PageLoad = () => ({
  item: { title: "Declare Items Surplus" },
  wide: true,
})
