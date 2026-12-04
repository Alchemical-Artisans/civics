import type { PageLoad } from "./$types"

export const load: PageLoad = () => ({
  details: {
    time: "7:00 PM",
    // 15.2 is the Public Safety Committee's minutes of 12 November, on the
    // Flock cameras and the draft ALPR ordinance. The Council's minutes of 11
    // August give the Police Department's and Flock's presentation its own
    // section, with councilors' questions and the two motions that sent the
    // matter to the City Solicitor and to this committee; the committee's own
    // minutes, which this packet carries, record twenty residents heard, eight
    // councilors' positions and a recorded 4-0 vote.
    //
    // 15.3 asks after the temporary bypass installed after the June force main
    // failure. The Water/Wastewater Director's report of 14 July has its own
    // section in that sitting's minutes: the bypass described, councilors'
    // questions on replacing the line and keeping the pumps, and the motion
    // that began the infrastructure risk assessment.
    //
    // 5.1.1, the surveillance technology ordinance, is the same matter as
    // 15.2 and is backed by the same sittings, but it is stamped "File 10
    // Days": the Council places it on file tonight, so it is not highlighted.
    // 13.1, the 309 East Broadway easement, is a step on the New Drinking
    // Water Source project but asks for no sum, so it does not meet the
    // `appropriation` test.
    highlights: [
      {
        item: "public-safety-committee-minutes",
        title: "Public Safety Committee Minutes, November 12, 2026",
        number: "15.2",
        reasons: [
          {
            kind: "discussed-before",
            meetings: [
              { id: "city-council-2026-08-11", label: "City Council, August 11, 2026" },
              {
                id: "public-health-safety-works-committee-2026-11-12",
                label: "Public Health, Safety & Works Committee, November 12, 2026",
              },
            ],
          },
        ],
      },
      {
        item: "wastewater-bypass-and-force-main-update",
        title: "Wastewater Bypass and Force Main Update",
        number: "15.3",
        reasons: [
          {
            kind: "discussed-before",
            meetings: [{ id: "city-council-2026-07-14", label: "City Council, July 14, 2026" }],
          },
        ],
      },
    ],
    location: {
      name: "Theodore A. Pelosi, Jr. Council Chambers, 4 Summer St, Room 202",
      mapQuery: "4 Summer Street, Haverhill, MA 01830",
    },
    remote: {
      url: "https://meet.google.com/mho-jfwy-mid",
    },
    // An agenda prints no roll call, so this is the roster alone, in the city's
    // own order.
    members: {
      source: {
        title: "the city's City Councilors page",
        url: "https://www.haverhillma.gov/government/mayor-and-council/city-councilors/",
      },
      roster: [
        { name: "Timothy J. Jordan", role: "President, Councilor At-Large" },
        { name: "John A. Michitson", role: "Vice President, Councilor At-Large" },
        { name: "Colin LePage", role: "Councilor At-Large" },
        { name: "Thomas J. Sullivan", role: "Councilor At-Large" },
        { name: "Ralph T. Basiliere", role: "Councilor Ward 1" },
        { name: "Daniel R. Diodati", role: "Councilor Ward 2" },
        { name: "Devan Ferreira", role: "Councilor Ward 3" },
        { name: "Melissa J. Lewandowski", role: "Councilor Ward 4" },
        { name: "Shaun P. Toohey", role: "Councilor Ward 5" },
        { name: "Michael S. McGonagle", role: "Councilor Ward 6" },
        { name: "Catherine P. Rogers", role: "Councilor Ward 7" },
      ],
    },
    notice: [
      "This meeting of Haverhill City Council will be held in-person at the location provided on this notice as its official meeting location pursuant to the Open Meeting Law. As the meeting is held in person at a physical location that is open and accessible to the public, the City Council is not required to provide remote access to the meeting. Members of the public are welcome to attend this in-person meeting. Please note that a live stream of the meeting is being provided only as a courtesy to the public, and the meeting will not be suspended or terminated if technological problems interrupt the virtual broadcast, unless otherwise required by law. Members of the public with particular interest in any specific item on this agenda should make plans for in-person vs. virtual attendance accordingly. Those attending tonight’s meeting should be aware that the meeting is being audio and video recorded by HCTV, The Eagle Tribune, and WHAV. Any audience members who wish to record any part of the meeting must inform the Council President who will announce the recording. This is to comply with the MA wiretap statute. Thank you.",
    ],
  },
})
