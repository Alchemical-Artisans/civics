import type { PageLoad } from "./$types"

/**
 * When and where the meeting is, read off the agenda's own heading block and
 * the Zoom invitation the board prints under it, laid out as the October
 * sitting's page lays out the same invitation: "and online" is the remote
 * option rather than part of the place, the room geocodes to nothing so the
 * map is handed the letterhead's street address, and the join link, meeting ID
 * and passcode are offered plainly with the board's other routes in behind the
 * disclosure. The invitation's "Topic" and "Time" lines restate the header and
 * are dropped, as is its "Join and take notes" link, which is the join link
 * again with "&mynotes=on" on the end.
 */
export const load: PageLoad = () => ({
  details: {
    time: "9:00AM",
    location: {
      name: "Haverhill City Hall, Haverhill Retirement Office, Room 303",
      mapQuery: "4 Summer Street, Haverhill, MA 01830",
    },
    remote: {
      url: "https://us02web.zoom.us/j/84172979566?pwd=7io1NsjTlmOJr7pDNXTAEIra8vGRDY.1",
      meetingId: "841 7297 9566",
      passcode: "868418",
      how: [
        "Meeting chat link https://us02web.zoom.us/launch/jc/84172979566",
        "One tap mobile +13092053325,,84172979566#,,,,*868418# US +13126266799,,84172979566#,,,,*868418# US (Chicago)",
        "Join by SIP • 84172979566@zoomcrc.com",
        "Join instructions https://us02web.zoom.us/meetings/84172979566/invitations?signature=op1AwAYJS1sZqDKeabFRNXut4MnUtTOif2BvRVK0qqo",
      ],
    },
    // The page's "Board Members" list, read again on 4 December 2026. The
    // administrator and clerks it names beside it are the system's staff, not
    // the board. The agenda's "In attendance" line is printed before the
    // sitting, so it is not a roll call and sets no `present`.
    members: {
      source: {
        title: "the city's Retirement page",
        url: "https://www.haverhillma.gov/government/human-resources/retirement/",
      },
      roster: [
        { name: "Anthony L. Haugh", role: "Chairman" },
        { name: "Richard MacDonald", role: "Vice Chairman" },
        { name: "James P. Cleary III" },
        { name: "Angel Perkins" },
        { name: "Pamela J. Carr" },
      ],
    },
  },
})
