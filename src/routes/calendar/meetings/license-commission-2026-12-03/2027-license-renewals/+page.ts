import type { PageLoad } from "./$types"

/**
 * Agenda items 6.1, 7.1, 8.1, 9.1, 10.1 and 11.1: the year's renewals, one
 * line per kind of licence, all resting on one spreadsheet the city printed
 * behind the agenda. The sheet's lists cut across the agenda's lines -- the
 * outdoor dining permits 8.1 renews have no list of their own, only a column
 * of the liquor list and a note against one common victualler -- so the six
 * lines share one page, each linked to its own heading, rather than six pages
 * that would split one document.
 *
 * `wide` because the liquor list runs to eight columns.
 */
export const load: PageLoad = () => ({
  item: { title: "2027 License Renewals" },
  wide: true,
})
