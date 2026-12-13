import type { Announcement } from "$lib/calendar"

/**
 * The outreach plan the Superintendent brought to the School Committee on 10
 * December names this sitting on its timeline -- "Jan 21 / School Building
 * Committee meeting" -- and nothing else on the site has it: the city's events
 * calendar has posted no notice for January yet. The timeline prints no year;
 * the same deck dates the MSBA submission that the timeline ends on "April 22,
 * 2027", which puts this in 2027. No hour: the slide gives the date alone.
 */
export const announced: Announcement = {
  board: "John Greenleaf Whittier School Building Committee",
  date: "2027-01-21",
  meeting: "school-committee-2026-12-10",
  item: "jg-whittier-school-building-project-update",
  title: "Announced at the School Committee meeting of December 10, 2026",
}
