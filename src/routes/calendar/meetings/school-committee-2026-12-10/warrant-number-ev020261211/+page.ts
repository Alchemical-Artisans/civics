import type { PageLoad } from "./$types"

/**
 * The agenda's own name for the item. The warrant heads itself "EV20261211"
 * and the agenda calls it "EV020261211" -- one zero apart, the same slip every
 * warrant since September carries -- and each spelling stays where the
 * document that prints it stands: the title and the page's opening sentence
 * are the agenda's, the cover sheet and the table's caption the warrant's own.
 *
 * The cover sheet the portfolio puts ahead of the bill list is transcribed
 * too, which the October page's warrant did not carry: it is the only place
 * the total is broken down -- LEA, Cafeteria, Grants, School Activities --
 * and those four add to the $2,182,901.16 the table does. Its signature is
 * drawn above a typed name, which is given; the School Committee approval
 * block under it is blank signature and date lines, and only its printed
 * words are transcribed.
 *
 * `wide` for the reason the Auditor's reports ask for it: four columns, one of
 * them a thirty-two character account string, over a thousand rows.
 */
export const load: PageLoad = () => ({
  item: { title: "Warrant Number EV020261211" },
  wide: true,
})
