import type { Announcement } from "$lib/calendar"

/**
 * The board's own agenda of 8 December closes by naming its next sitting, and
 * nothing else on the site has it: the events calendar has posted no notice
 * for January and no document has been scraped for the date. This is what puts
 * the sitting on the calendar, and keeps it there once a notice arrives and
 * then drops out of the forward projection.
 */
export const announced: Announcement = {
  board: "Retirement Board",
  date: "2027-01-12",
  time: "9:00AM",
  meeting: "retirement-board-2026-12-08",
  title: "Announced at the Retirement Board meeting of December 8, 2026",
}
