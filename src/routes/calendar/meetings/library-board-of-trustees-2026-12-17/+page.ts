import type { PageLoad } from "./$types"

/**
 * When and where the meeting is, read off the head of the city's agenda, and
 * who sits on the board. This agenda names the Milhendler Room where the
 * board's earlier agendas this year named the Whittier Board Room; it is the
 * room as printed, not a correction of either.
 */
export const load: PageLoad = () => ({
  details: {
    time: "9:30 a.m.",
    location: {
      name: "Milhendler Room, Haverhill Public Library",
      // The room geocodes to nothing; hand the map the library's address.
      mapQuery: "99 Main Street, Haverhill, MA 01830",
    },
    // The page calls the board seven-member and names six, so `partial`.
    members: {
      source: {
        title: "the library's Trustees page",
        url: "https://haverhillpl.org/trustees/",
      },
      partial: true,
      roster: [
        { name: "The Honorable Melinda Barrett, Mayor of Haverhill", role: "Chair" },
        { name: "Richard J. Sheehan", role: "Vice Chair" },
        { name: "Deborah Y. Coletti" },
        { name: "Kathy Bresnahan" },
        { name: "Joan Kimball" },
        { name: "Dan Lyons" },
      ],
    },
  },
})
