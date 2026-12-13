import type { PageLoad } from "./$types"

/**
 * The agenda's own name for the item, as printed, without its full stop. The
 * deck behind it calls the undertaking the "J.G. Whittier & Tilton Building
 * Project"; the project page this item's agenda line opens is the Whittier
 * Middle School Project, the city's own name for it.
 *
 * The deck is the district's own file, posted beside the portfolio rather than
 * inside it, so the link at the foot is the city's PDF. Its nine slides are
 * words in boxes, transcribed slide by slide; its running footer, "December
 * 2026" and a page number, is left off. The deck's own slip, "choice.That",
 * stays.
 *
 * Slide 4 is a timeline drawn as two staggered rows of boxes on one line, with
 * a coloured dot under each that the legend keys to polling, an information
 * session, a committee meeting or the preferred-option vote. Read left to right
 * along the line, the boxes alternate top and bottom, and that is the order
 * here -- which is date order, with the two "Late March" boxes in the order
 * the line draws them. Each dot's colour is the legend's word, given as the
 * kind of entry; the "Polling" box for 11 December to 12 February is a run of
 * days the line draws as one dot.
 *
 * The 21 January School Building Committee meeting had nothing on the
 * calendar, so a placeholder is written for it under that committee's
 * calendar name, John Greenleaf Whittier School Building Committee, and the
 * date links to it. The deck gives no years on the timeline; its third slide
 * dates the MSBA submission "April 22, 2027", which puts the January to April
 * entries in 2027. The other dates on the timeline are named by a month alone
 * or a part of one, and name no sitting a link could go to.
 */
export const load: PageLoad = () => ({
  item: { title: "JG Whittier School Building Project Update" },
})
