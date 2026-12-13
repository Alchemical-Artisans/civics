import type { PageLoad } from "./$types"

/**
 * An approval line that is only a date normally stays on the outline -- but
 * this one is not only a date, for the reason the October sittings' approvals
 * were not: the minutes are the whole record of what the Committee did on 19
 * November, and the city publishes School Committee minutes nowhere else.
 * Without this page the vote for an independent investigation of the
 * Consentino gas leak, the 6-1-1 vote approving the J.G. Whittier educational
 * plan and the superintendent's goals for 2026-2029 exist on this site only
 * inside a PDF.
 *
 * They are transcribed here, on the sitting that votes to approve them,
 * rather than onto the 19 November meeting page, which is still the
 * placeholder written from the October outreach slide: what the Committee
 * is voting on tonight is this document, and its own heading links back to
 * that sitting.
 *
 * The roll call and the votes are printed two members to a row; here each is
 * one table in the document's own order down the first column and then the
 * second, as the October pages do. The minutes mix "•" and "§" bullets, and
 * the document sets neither list under the other, so each run of bullets is
 * one flat list here whichever mark it carries; nothing is added or dropped. The minutes' own slips stay: "July
 * Perez", "Constantino Middle School" beside "Consentino", "gas link", "Dr,
 * Marotta", "Melissa reported highlighted", "Yannakoreuas", the restated
 * sentence "The superintendent commended teachers", "Mr. Hengelsberg
 * reaffirmed its commitment", and Ms. Oberstein for a teacher the minutes
 * also call Dorian Oberstein. The three tables the minutes print -- the
 * enrollment configurations, the milestones, and the School Building
 * Committee's membership -- are tables here too, under no caption, since the
 * minutes give them none; the membership table's unclosed "(SBC Chairperson"
 * is as printed.
 *
 * Links are to pages the minutes name: the City Council item accepting the
 * playground, the Policy Subcommittee's and the Superintendent Goals
 * Subcommittee's sittings, and the sitting of 22 October whose minutes are
 * approved. The Council's vote on the Golden Hill playground was on 1
 * December, after this sitting, and is linked from the sentence naming it.
 * Warrant EV020261120 is not linked: the 19 November sitting has no item page
 * for it.
 *
 * The minutes are an excerpt of the portfolio, pages 53 to 66, printed 1 to
 * 14 and none missing.
 */
export const load: PageLoad = () => ({
  item: { title: "Hybrid Regular Meeting Minutes of November 19, 2026" },
})
