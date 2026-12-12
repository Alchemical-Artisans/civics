import type { Announcement } from "$lib/calendar"

/**
 * The board's own agenda of 17 December closes by naming its next sitting, and
 * nothing else on the site has it: the city's events calendar has posted no
 * notice for January yet and no document has been scraped for the date. This
 * is what puts the sitting on the calendar, and keeps it there once a notice
 * does arrive and then drops out of the forward projection, which would
 * otherwise leave this page with no sitting and fail the build.
 *
 * The announcement is the date alone, so no hour is stated here.
 */
export const announced: Announcement = {
  board: "Library Board of Trustees",
  date: "2027-01-21",
  meeting: "library-board-of-trustees-2026-12-17",
  title: "Announced at the Library Board of Trustees meeting of December 17, 2026",
}
