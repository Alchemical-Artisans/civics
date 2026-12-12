import type { PageLoad } from "./$types"

/**
 * When and where the meeting was, read off the head of the city's minutes --
 * "Tuesday, December 1, 2026- 10:00AM, ASSESSORS OFFICE, CITY HALL, RM 115" --
 * and who sat at it, off the minutes' own roll. The layout renders these into
 * the page header; see $lib/calendar's MeetingDetails for why none of it can
 * come from the scrape.
 */
export const load: PageLoad = () => ({
  details: {
    time: "10:00AM",
    location: {
      name: "Assessors Office, City Hall, Rm 115",
      // The room geocodes to nothing; hand the map the street address, which
      // the minutes print in their own footer.
      mapQuery: "4 Summer Street, Haverhill, MA 01830",
    },
    // The "Board of Assessors" row of the department table on the city's
    // Assessors page, which prints the three names and no seats beside them.
    // Three is the whole of it, so no `partial`: the same three these minutes
    // take a roll call of.
    members: {
      source: {
        title: "the city's Assessors page",
        url: "https://www.haverhillma.gov/government/assessors/",
      },
      roster: [{ name: "Stephen Gullo" }, { name: "Roy Wright" }, { name: "Chris M. Loughnane" }],
      // The minutes' own item 2, names and seats as it prints them, typo
      // included: "Present were Chris Loughnane-Chariman, Stephen Gullo-Board
      // Member, Roy Wright-Board Member joined telephonically." The trailing
      // clause is read as Roy Wright's alone because item 8's roll of the
      // executive session says so in as many words -- "Roy Wright joined
      // telephonically, Stephen Gullo and Chris Loughnane were present".
      present: ["Chris Loughnane-Chariman", "Stephen Gullo-Board Member"],
      remote: ["Roy Wright-Board Member"],
    },
  },
})
