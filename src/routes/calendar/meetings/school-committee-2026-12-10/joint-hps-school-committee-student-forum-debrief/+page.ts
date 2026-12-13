import type { PageLoad } from "./$types"

/**
 * The agenda's own name for the item, as printed, without its full stop.
 *
 * Two documents sit behind the line and both are transcribed: the district's
 * written notes from the forum, which the portfolio carries as 3 (A), and the
 * six-slide "Student Voice Forum" deck the district posted beside the
 * portfolio as a file of its own. They say much the same thing twice -- the
 * deck is the notes cut down -- but in different words, and neither is the
 * other's quotation.
 *
 * The notes' Part II is two three-column tables with a run of figures between
 * them, "Most frequently identified strengths": in the document each theme
 * and its count are separate lines, which is how a bar chart flattens when it
 * is exported to text, and that is how they are kept, as the lines the page
 * prints. The notes end on a bare "1." with nothing after it, and that is
 * kept too.
 *
 * The forum itself is the School Committee's sitting of 4 December, which has
 * a page of its own; the notes' date line links there.
 */
export const load: PageLoad = () => ({
  item: { title: "Joint HPS/School Committee Student Forum Debrief" },
})
