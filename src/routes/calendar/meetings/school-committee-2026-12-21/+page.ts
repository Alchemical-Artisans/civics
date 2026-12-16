import type { PageLoad } from "./$types"

/**
 * When and where the meeting is, read off the Vice Chairperson's Open Meeting
 * Law posting to the City Clerk -- a one-page letter with the three-item
 * agenda set inside it, which is the whole of what the city published for
 * this sitting. The notice is titled plainly "Haverhill School Committee", but
 * the letter says it is the Subcommittee for the Superintendent's Goals/
 * Contract that meets, in executive session: the same special subcommittee
 * whose 13 and 19 October and 12 November sittings are filed under the School
 * Committee, so this one is too.
 *
 * Neither the letter's opening paragraph nor the signature under it is
 * transcribed: the paragraph says in prose what the date line and the location
 * link say above it. The letter carries no closing paragraph, so there is
 * nothing for `notice`, and it prints no way to join from elsewhere, so no
 * `remote` either.
 *
 * No `members`, for the reason the 12 November page gives: the subcommittee
 * was created by vote on 24 September 2026, after the year's assignments were
 * published, and no roster page names it.
 *
 * No item pages: the agenda is a roll call, the motion to close the session
 * and adjournment, and the motion is the whole of item 2 -- there is nothing
 * under it to move to a page of its own, as on the Negotiating Subcommittee's
 * executive-session agendas. No highlights: nothing here meets a test.
 */
export const load: PageLoad = () => ({
  details: {
    time: "6:30 pm",
    location: {
      name: "Mayor's Office, City Hall, 4 Summer Street, Room 100, Haverhill, MA 01830",
      // The room geocodes to nothing; hand the map the street address.
      mapQuery: "4 Summer Street, Haverhill, MA 01830",
    },
  },
})
