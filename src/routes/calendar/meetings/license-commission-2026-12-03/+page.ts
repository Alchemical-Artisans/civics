import type { PageLoad } from "./$types"

/**
 * When and where the meeting is, read off the head of the city's agenda. The
 * layout renders these into the page header; see $lib/calendar's
 * MeetingDetails for why none of it can come from the scrape. The Google Meet
 * code the agenda prints a second time ("Or open Meet and enter this code")
 * is `meetingId`.
 */
export const load: PageLoad = () => ({
  details: {
    time: "6:00 PM",
    location: {
      name: "City Council Chambers – Room 202",
      // The room geocodes to nothing; hand the map the street address.
      mapQuery: "4 Summer Street, Haverhill, MA 01830",
    },
    remote: {
      url: "https://meet.google.com/nsf-sqyk-oxn",
      meetingId: "nsf-sqyk-oxn",
      how: ["Dial in (audio only): (US) +1 385-999-6132 PIN: 477 471 855#"],
    },
    notice: [
      "This meeting/hearing of Haverhill License Commission will be held in-person at the location provided on this notice. Members of the public are welcome to attend this in-person meeting. Please note that while an option for remote attendance and/or participation is being provided as a courtesy to the public, the meeting/hearing will not be suspended or terminated if technological problems interrupt the virtual broadcast, unless otherwise required by law. Members of the public with particular interest in any specific item on this agenda should make plans for in-person vs. virtual attendance accordingly.",
    ],
    members: {
      source: {
        title: "the city's License Commission page",
        url: "https://www.haverhillma.gov/government/boards-committees-and-commissions/license-commission/",
      },
      roster: [
        { name: "Elizabeth A. Laliberty", role: "Chairperson" },
        { name: "Patrick J. Driscoll" },
        { name: "Linda L. Koutoulas" },
      ],
    },
    /**
     * Klin Thai's third sitting on one question, why the restaurant has not
     * opened. On September 3 the minutes give it its own recorded discussion
     * -- the contractor's delays, a promised completion of October 15 -- and a
     * 3-0 motion requiring the Clerk be told by October 26 that construction
     * was complete or the matter continued to November 5; it was, and then
     * again to here. No minutes of November 5 are published yet, so that
     * sitting is not cited.
     */
    highlights: [
      {
        item: "klin-thai-status-of-business",
        title: "Klin Thai Haverhill – Status of Business",
        number: "3.1",
        reasons: [
          {
            kind: "discussed-before",
            meetings: [
              {
                id: "license-commission-2026-09-03",
                label: "License Commission, September 3, 2026",
              },
            ],
          },
        ],
      },
    ],
  },
})
