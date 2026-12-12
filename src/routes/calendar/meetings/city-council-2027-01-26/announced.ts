import type { Announcement } from "$lib/calendar"

/**
 * The City Council's agenda of 15 December 2026 sets six hearings for this
 * day -- the marijuana overlay consolidation, the special permit at 403
 * Amesbury Rd and four National Grid petitions -- each stamped "Hearing for
 * January 26, 2027". The Council's own rule projects no sitting past the end
 * of the year it was built in, so without this the calendar would not have
 * the day at all. The item is the first of the six.
 */
export const announced: Announcement = {
  board: "City Council",
  date: "2027-01-26",
  meeting: "city-council-2026-12-15",
  item: "marijuana-overlay-consolidation",
  title: "Hearings set at the City Council meeting of December 15, 2026",
}
