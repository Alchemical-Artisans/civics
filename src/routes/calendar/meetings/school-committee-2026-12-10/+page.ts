import type { PageLoad } from "./$types"

/**
 * When and where the meeting is, read off the Vice Chairperson's Open Meeting
 * Law posting to the City Clerk and the head of the agenda it attaches. Split
 * the way the October sittings' pages split it: when and where in the header,
 * how to take part remotely behind a disclosure beside it, and the standing
 * Open Meeting Law paragraph behind the information icon.
 *
 * The letter's opening paragraph recites the day, the hours and the room, which
 * are the date line and the location link, so it is not repeated, and the
 * signature under it goes with it. The remote-meeting act's 2027 sunset, which
 * both the letter and the agenda print, and the wiretap statement the chair
 * reads at the top of every meeting are the same text on every board's agenda
 * in the city. The letter's sentence that the meeting is live-streamed by
 * Haverhill Community Television and broadcast over WHAV is not here either:
 * the School Committee is one of the three boards the page derives a channel 8
 * link for.
 *
 * The letter gives "from 7:00 pm to 10:00 pm" and the agenda "@ 7:00 pm"; the
 * time is the agenda's, the way the October pages take it, since the closing
 * hour is the posting's estimate rather than a part of the sitting.
 *
 * The roster is the one the October sittings use, the district's School
 * Committee page, re-read for this sitting; it names the same eleven.
 *
 * `highlights`: item 3 (D) is the one item answering a test. The minutes of 19
 * November -- which this sitting approves under 8 (A), and which are
 * transcribed on that item's page -- give the J.G. Whittier project its own
 * section running across five pages: a presentation, questions from Mr. Morrow
 * and Mrs. Basiliere, a resident heard on Tilton's closure, and a 6-1-1 roll
 * call approving the educational plan. That is `discussed-before`.
 * 8 October's minutes record a presentation and a single comment on the same
 * project, which the 22 October page already judged a mention, so they are
 * not listed. Nothing else qualifies: the financial literacy conference report
 * follows two sentences in the minutes of 10 September, a mention; no packet
 * carries a letter opposing anything; and the warrant is not an appropriation
 * to a project this site follows.
 */
export const load: PageLoad = () => ({
  details: {
    time: "7:00 pm",
    location: {
      name: "Theodore A. Pelosi, Jr. City Council Chambers, City Hall, Room 202, 4 Summer Street, Haverhill, MA 01830",
      // The room geocodes to nothing; hand the map the street address.
      mapQuery: "4 Summer Street, Haverhill, MA 01830",
    },
    // No `url`: the join link is emailed to whoever registers, and the form's
    // address as printed, `google.com/forms/d/17Z87UgL`, is an eight-character
    // id where Google uses forty-odd and does not resolve -- the same address
    // the October postings printed. It stays text. The two paragraphs are the
    // letter's, which says the same as the agenda's one paragraph in more
    // words; the agenda's adds that the link arrives "at least two hours
    // before the meeting" and that in-person comment needs no registration,
    // so it is given too.
    remote: {
      how: [
        "In order to register to participate in public comment (virtual only) during the school committee meeting, please register here at least 6 hours prior to meeting: google.com/forms/d/17Z87UgL. No AI Notetakers allowed in meeting.",
        "A link to the public comment sessions of the meeting will be emailed to you at the address you supply prior to the start of the meeting. In-person public comment will be held in the City Council Chambers.",
        "In order to register to participate in remote public comment only during the school committee meeting, please register here at least 6 hours prior to the meeting: google.com/forms/d/17Z87UgL. A link to the public comment session of the meeting will be emailed to you at the address you supply at least two hours before the meeting. There will also be in-person public comments, which do not require registration.",
      ],
    },
    notice: [
      "This meeting of the Haverhill School Committee will be held in-person at the location provided on this notice as its official meeting location pursuant to the Open Meeting Law. As the meeting is held in person at a physical location that is open and accessible to the public, the School Committee is not required to provide remote access to a meeting. Members of the public are welcome to attend this in-person meeting. Please note that a live stream of the meeting is being provided only as a courtesy to the public, and the meeting will not be suspended or terminated if technological problems interrupt the virtual broadcast, unless otherwise required by law. Members of the public with particular interest in any specific item on this agenda should make plans for in-person vs. virtual attendance accordingly. Thank you.",
    ],
    members: {
      source: {
        title: "the district's School Committee page",
        url: "https://www.haverhill-ps.org/school-committee/",
      },
      roster: [
        { name: "Mayor Melinda E. Barrett", role: "School Committee Chairperson" },
        { name: "Dr. Thomas Grannemann", role: "School Committee Vice Chairperson, Ward 7" },
        { name: "Mrs. Amanda Basiliere", role: "Ward 4" },
        { name: "Mr. Robert Brown, III", role: "Ward 2" },
        { name: "Ms. Yonnie Collins", role: "Ward 6" },
        { name: "Ms. Penelope Guerrero", role: "At-Large" },
        { name: "Mr. Josiah E. Morrow", role: "At-Large" },
        { name: "Ms. Mirca Zoraida Rivera", role: "Ward 1" },
        { name: "Ms. Maura Ryan-Ciardiello", role: "Ward 3" },
        { name: "Mrs. Toni Sapienza Donais", role: "At-Large" },
        { name: "Dr. Jill Story", role: "Ward 5" },
      ],
    },
    highlights: [
      {
        item: "jg-whittier-school-building-project-update",
        title: "JG Whittier School Building Project Update",
        number: "3 (D)",
        reasons: [
          {
            kind: "discussed-before",
            meetings: [
              {
                id: "school-committee-2026-11-19",
                label: "Hybrid Regular Meeting Minutes of November 19, 2026",
              },
            ],
          },
        ],
      },
    ],
  },
})
