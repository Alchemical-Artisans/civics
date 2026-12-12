import type { PageLoad } from "./$types"

/**
 * When and where the meeting is. The agenda's own line under its rule gives
 * "5:15 PM / Hunking Conference Room"; the cover letter to the City Clerk
 * behind it gives the hour as a range and, unlike October's agenda, the
 * school's street address, so both come from the letter. The layout renders
 * these into the page header; see $lib/calendar's MeetingDetails for why none
 * of it can come from the scrape.
 */
export const load: PageLoad = () => ({
  details: {
    time: "5:15 P.M - 6:15 P.M.",
    location: {
      name: "Hunking Conference Room",
      // The room geocodes to nothing; hand the map the address the cover
      // letter prints ("C.D. Hunking 480 S. Main St. Haverhill, MA 01835").
      mapQuery: "480 S. Main St, Haverhill, MA 01835",
    },
    // As in October, the roster is the agenda's own Roll Call block -- nobody
    // publishes this council's membership anywhere else -- under its three
    // headings, "Parents" read singly. It names fifteen where October's named
    // sixteen: Erin Niedbala, listed under "Staff:" then, is not on this one.
    // It is the list to be called, not an attendance record, so there is no
    // roll call here, only the roster.
    members: {
      source: {
        title: "the council's own agenda for this sitting",
        url: "https://events.haverhillma.gov/default/Detail/2026-12-10-1715-Hunking-Site-Council/da9539f5-0375-4a4d-bd66-b51a00e62b34",
      },
      roster: [
        { name: "Timothy Betty", role: "Admin" },
        { name: "Susan Hall", role: "Staff" },
        { name: "Sydney Owen", role: "Staff" },
        { name: "Jane Wuestkamp", role: "Staff" },
        { name: "Jessica Corcum", role: "Staff" },
        { name: "Jennifer Fielding", role: "Staff" },
        { name: "Kate Antaya", role: "Parent" },
        { name: "Melissa Geoffroy", role: "Parent" },
        { name: "Jeremy Holbrook", role: "Parent" },
        { name: "Nikky Troumbetas", role: "Parent" },
        { name: "Bobby Brown", role: "Parent" },
        { name: "Ryan Clarke", role: "Parent" },
        { name: "Hana Abualragheb", role: "Parent" },
        { name: "Tom Holt", role: "Parent" },
        { name: "Lindsey Clarke", role: "Parent" },
      ],
    },
  },
})
