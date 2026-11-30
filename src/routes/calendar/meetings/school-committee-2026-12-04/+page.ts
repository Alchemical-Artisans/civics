import type { PageLoad } from "./$types"

/**
 * When and where the forum is, read off the Vice Chairperson's Open Meeting
 * Law posting to the City Clerk of 25 November 2026. The city published it
 * twice -- a scan hung off the events calendar's notice, and the district's
 * own text copy on its meeting-schedule page -- and the two are the same
 * letter, the scan carrying the Clerk's stamp of 30 November.
 *
 * The letter carries no numbered agenda. Its first paragraph says in prose
 * what the date line, the hour and the location link say above the page, so
 * it is not transcribed, and the signature goes with it; its second, what the
 * forum is for, is the whole of what the document says about the business,
 * so it is the page. The closing sentence on the Governor's extension of
 * remote meetings to June 30, 2027 is the same notice every board in the
 * city carries and belongs to none of them.
 *
 * No `remote`: the letter prints no way to join from elsewhere. The School
 * Committee is one of the three boards the page derives a channel 8 link for.
 *
 * `members` is the Committee as the district's School Committee page names it,
 * read again on 30 November 2026 and unchanged from the 2 November sitting's:
 * the Mayor as ex-officio Chairperson and the ten elected members. The page
 * names all eleven, so there is no `partial`; the Secretary is staff.
 *
 * No `highlights`: there are no items, and so nothing to test.
 */
export const load: PageLoad = () => ({
  details: {
    // The letter gives an end as well as a start; both are the city's.
    time: "10:00 am-11:15 am",
    location: {
      name: "the library at Haverhill High School, 137 Monument Street, Haverhill, MA 01832",
      // The room geocodes to nothing; hand the map the street address.
      mapQuery: "137 Monument Street, Haverhill, MA 01832",
    },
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
  },
})
