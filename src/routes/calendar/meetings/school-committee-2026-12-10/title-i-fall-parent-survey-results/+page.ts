import type { PageLoad } from "./$types"

/**
 * The agenda's own name for the item, as printed, without its full stop. The
 * deck calls itself "HPS Fall 2026 Family Survey"; the title stays the
 * agenda's, since that is the line a reader followed here.
 *
 * The deck is the district's own file, posted beside the portfolio rather
 * than inside it, so the link at the foot is the city's PDF and nothing is
 * cut. Its name says "No Text Outlines", and the slides do carry their text
 * as text.
 *
 * **What is a drawing is not transcribed**, and here very little is: the
 * charts on slides 4, 5 and 7 are bars with their figures printed on them, so
 * each is a table of those figures, under the legend's own words for the
 * columns. Slide 5's bars are three segments each, in the legend's order;
 * slide 7's are two bars per measure and the difference beside them. The deck's
 * running footer, "Fall 2026 Family Survey | Perceptions of responding
 * families; approximate results", is on every slide and is given once, at the
 * end. `wide` for slide 6, seven columns.
 */
export const load: PageLoad = () => ({
  item: { title: "Title I Fall Parent Survey Results" },
  wide: true,
})
