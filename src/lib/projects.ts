/**
 * Projects: one thing the city is doing, followed across every sitting that
 * touched it.
 *
 * The calendar is organised the way the city publishes -- a sitting, then its
 * agenda, then the items on it -- and that is the wrong shape for anything
 * that takes more than one evening. An election is a warrant the Council
 * receives, an early-voting schedule the Clerk announces, a posting deadline
 * and a polling day; on the calendar those are four entries in two months
 * with nothing joining them. A project is the join: a page of its own, with a
 * timeline of every agenda item that bears on it, and each of those items
 * linking back.
 *
 * The timeline is declared here, in one place, rather than by each item page
 * saying which project it belongs to: the project page has to list its items
 * in order, and the meeting layout has to find an item's project, so one of
 * them would otherwise be restating the other. An item is named by its
 * meeting id and its directory name, the two segments of its URL -- the same
 * identity the layout already reads off the URL to find the meeting.
 *
 * A project page itself is hand-written, one static route each under
 * `src/routes/projects/`, the same way a meeting write-up is: what an election
 * needs (a map, a ballot per precinct) is not what a building project would.
 */

/** An agenda item on a project's timeline. */
import { Router } from "./router"

export interface ItemEntry {
  kind: "item"
  /** The meeting's id, e.g. `city-council-2026-10-06`. */
  meeting: string
  /** The item page's directory name beneath the meeting. */
  item: string
  board: string
  /**
   * The agenda's own number for the item, as printed. Empty where the board
   * prints none -- the Planning Board's agendas number nothing.
   */
  number: string
  title: string
}

/**
 * A date a document on the timeline sets, rather than a sitting: early voting
 * opening, a filing deadline, the election itself. Shown on the timeline so a
 * reader can see what the agenda items were *for*, and where the process
 * stands, but drawn apart from the agenda items, since nobody met.
 */
export interface DateEntry {
  kind: "date"
  date: string
  /** The last day of a run of days, like early voting's. */
  through?: string
  title: string
  /** The agenda item whose document states the date. */
  from: { meeting: string; item: string }
}

export type Entry = ItemEntry | DateEntry

export interface Project {
  slug: string
  title: string
  /**
   * What sort of undertaking it is, which is how the bar's Projects menu
   * groups them: an election, or an initiative -- a study or a programme of
   * work the Council has set going, followed until it reports. The menu's
   * budgets are fiscal years from `budget.json` rather than entries here.
   */
  kind: "election" | "initiative"
  /**
   * Over, and no longer listed in the bar's Projects menu. The page and its
   * links stay where they are; only the menu forgets it.
   */
  archived?: boolean
  entries: Entry[]
}

export const PROJECTS: Project[] = [
  {
    slug: "2026-state-election",
    title: "2026 State Election",
    kind: "election",
    archived: true,
    entries: [
      {
        kind: "item",
        meeting: "city-council-2026-07-14",
        item: "polling-place-changes",
        board: "City Council",
        number: "8.2",
        title: "Polling Place Changes",
      },
      {
        kind: "item",
        meeting: "city-council-2026-07-14",
        item: "primary-election-warrant",
        board: "City Council",
        number: "8.3",
        title: "Election Warrant, 2026 State Primary",
      },
      {
        kind: "item",
        meeting: "city-council-2026-08-11",
        item: "early-voting-schedule",
        board: "City Council",
        number: "8.1",
        title: "Early Voting Schedule and Election Deadlines, State Primary",
      },
      {
        kind: "date",
        date: "2026-08-22",
        through: "2026-08-28",
        title:
          "Early voting for the State Primary, in the Early Voting Room on the basement level of City Hall",
        from: { meeting: "city-council-2026-08-11", item: "early-voting-schedule" },
      },
      {
        kind: "date",
        date: "2026-08-25",
        title: "Vote-by-mail applications for the State Primary must be received by 5:00 PM",
        from: { meeting: "city-council-2026-08-11", item: "early-voting-schedule" },
      },
      {
        kind: "date",
        date: "2026-08-25",
        title: "Primary warrant must be posted, at least seven days before the primary",
        from: { meeting: "city-council-2026-07-14", item: "primary-election-warrant" },
      },
      {
        kind: "date",
        date: "2026-09-01",
        title: "State Primary, 7:00 A.M. to 8:00 P.M.",
        from: { meeting: "city-council-2026-07-14", item: "primary-election-warrant" },
      },
      {
        kind: "item",
        meeting: "city-council-2026-10-06",
        item: "early-voting-schedule",
        board: "City Council",
        number: "8.1",
        title: "Early Voting Schedule and Election Deadlines",
      },
      {
        kind: "item",
        meeting: "city-council-2026-10-06",
        item: "election-warrant",
        board: "City Council",
        number: "8.2",
        title: "Election Warrant, 2026 State Election",
      },
      {
        kind: "date",
        date: "2026-10-17",
        through: "2026-10-30",
        title: "Early voting, in the Early Voting Room on the basement level of City Hall",
        from: { meeting: "city-council-2026-10-06", item: "early-voting-schedule" },
      },
      {
        kind: "date",
        date: "2026-10-27",
        title: "Vote-by-mail applications must be received by 5:00 PM",
        from: { meeting: "city-council-2026-10-06", item: "early-voting-schedule" },
      },
      {
        kind: "date",
        date: "2026-10-27",
        title: "Warrant must be posted, at least seven days before the election",
        from: { meeting: "city-council-2026-10-06", item: "election-warrant" },
      },
      {
        kind: "item",
        meeting: "city-council-2026-10-27",
        item: "state-election-reminder",
        board: "City Council",
        number: "8.2",
        title: "Last Week of Early Voting, and the Two-Card Ballot",
      },
      {
        kind: "date",
        date: "2026-11-03",
        title: "Election Day, 7:00 A.M. to 8:00 P.M.",
        from: { meeting: "city-council-2026-10-06", item: "election-warrant" },
      },
    ],
  },
  {
    slug: "infrastructure-risk-assessment",
    title: "Infrastructure Risk Assessment",
    kind: "initiative",
    entries: [
      // The motion was made on the Water/Wastewater Director's report of the
      // 42" force main break, so the item is the report's; the title is the
      // step the motion is in this project, not the agenda's name for it.
      {
        kind: "item",
        meeting: "city-council-2026-07-14",
        item: "force-main-sewer-break-update",
        board: "City Council",
        number: "5.3",
        title: "Motion to begin initiative",
      },
      {
        kind: "item",
        meeting: "planning-and-development-committee-2026-10-19",
        item: "critical-infrastructure-risk-assessment",
        board: "Planning and Development Committee",
        number: "Doc. 32-k",
        title: "Determine scope and outcomes",
      },
    ],
  },
  /**
   * The radial collector well at 309 East Broadway: a second drinking water
   * source off the Merrimack River, borrowed for in 2016 and back before the
   * Council ten years later to raise the borrowing to the project's revised
   * cost. Registered at that second sitting, the first since the site has had
   * pages that the matter came back to.
   */
  {
    slug: "new-drinking-water-source",
    title: "New Drinking Water Source",
    kind: "initiative",
    entries: [
      {
        kind: "item",
        meeting: "city-council-2016-09-27",
        item: "new-drinking-water-source-loan-order",
        board: "City Council",
        number: "3.1",
        title: "$17,168,750 loan order filed",
      },
      // Read off the clerk's record on Document 15-J, which the 2026 packet
      // carries.
      {
        kind: "date",
        date: "2016-10-11",
        title: "Loan order passed, 8 yeas, 1 nay",
        from: {
          meeting: "city-council-2026-12-01",
          item: "new-drinking-water-source-loan-order",
        },
      },
      // The well's land: the order of taking and the loan order that pays for
      // it, passed the same evening.
      {
        kind: "item",
        meeting: "city-council-2026-06-02",
        item: "309-east-broadway-taking",
        board: "City Council",
        number: "5.4",
        title: "Order of taking for 309 East Broadway, $1,800,000.00",
      },
      {
        kind: "item",
        meeting: "city-council-2026-06-02",
        item: "309-east-broadway-loan-order",
        board: "City Council",
        number: "16.3",
        title: "$900,000.00 loan order to acquire the land",
      },
      {
        kind: "item",
        meeting: "city-council-2026-12-01",
        item: "new-drinking-water-source-loan-order",
        board: "City Council",
        number: "5.4",
        title: "Order to increase the borrowing to $26,075,850",
      },
      {
        kind: "item",
        meeting: "city-council-2026-12-08",
        item: "309-east-broadway-easement",
        board: "City Council",
        number: "13.1",
        title: "Easement to National Grid for the well's electric service",
      },
      {
        kind: "item",
        meeting: "city-council-2026-12-15",
        item: "new-drinking-water-source-loan-order",
        board: "City Council",
        number: "16.2",
        title: "Order to increase the borrowing back from its ten days on file",
      },
    ],
  },
  {
    slug: "whittier-middle-school-project",
    title: "Whittier Middle School Project",
    kind: "initiative",
    entries: [
      // The city's own name for the undertaking is the Whittier Middle School
      // Project; the School Committee's agenda calls the same thing
      // "JGW/Tilton School Building Updates", since what is being decided is
      // partly whether Tilton closes.
      //
      // The two earlier sittings the project has on this site -- the School
      // Committee's of 8 October, where the Superintendent first set out the
      // three enrollment options, and the School Building Committee's of 14
      // October -- are not entries here, because neither has an item page for
      // a step to point at: 8 October's packet carried nothing behind the
      // line, and 14 October's posting is four bare agenda lines. Writing
      // either up turns it into an ordinary item entry.
      {
        kind: "item",
        meeting: "school-committee-2026-10-22",
        item: "jgw-tilton-school-building-updates",
        board: "School Committee",
        number: "4 (C)",
        title: "Feasibility study, enrollment options and existing conditions",
      },
      {
        kind: "date",
        date: "2026-11-05",
        title: "Public information session at Whittier Middle School, 6:00 PM",
        from: {
          meeting: "school-committee-2026-10-22",
          item: "jgw-tilton-school-building-updates",
        },
      },
      {
        kind: "item",
        meeting: "john-greenleaf-whittier-middle-school-site-council-2026-11-18",
        item: "building-project-updates",
        board: "John Greenleaf Whittier Middle School Site Council",
        number: "",
        title: "Update to the school's Site Council",
      },
      // The Site Council's agenda prints only the date and "Informational
      // Meeting/ Tour": no hour, no place.
      {
        kind: "date",
        date: "2026-11-30",
        title: "Informational meeting and tour",
        from: {
          meeting: "john-greenleaf-whittier-middle-school-site-council-2026-11-18",
          item: "building-project-updates",
        },
      },
      // The designer's schedule names this as the next thing the city owes the
      // MSBA. March 2028's funding votes are on the same schedule but as a
      // week rather than a day, and the deck's own two charts disagree about
      // which week, so they are left off rather than picked between.
      {
        kind: "date",
        date: "2026-12-09",
        title: "Preliminary Design Program due to the MSBA",
        from: {
          meeting: "school-committee-2026-10-22",
          item: "jgw-tilton-school-building-updates",
        },
      },
      // The educational plan the Committee approved on 19 November is not a
      // step here: that sitting's page is still a placeholder with no item
      // page, and its minutes are transcribed under the 10 December item
      // approving them rather than as a step of their own.
      {
        kind: "item",
        meeting: "school-committee-2026-12-10",
        item: "jg-whittier-school-building-project-update",
        board: "School Committee",
        number: "3 (D)",
        title: "Community outreach plan and decision deadlines",
      },
      // The outreach plan's timeline. Only the entries it gives a day for are
      // here; "Mid January", "Late February" and the rest name a part of a
      // month, and an entry needs a date. Its 21 January School Building
      // Committee meeting is a sitting with a placeholder page of its own.
      {
        kind: "date",
        date: "2026-12-11",
        through: "2027-02-12",
        title: "Tilton community polling",
        from: {
          meeting: "school-committee-2026-12-10",
          item: "jg-whittier-school-building-project-update",
        },
      },
      {
        kind: "date",
        date: "2027-04-01",
        title: "School Building Committee votes on preferred option",
        from: {
          meeting: "school-committee-2026-12-10",
          item: "jg-whittier-school-building-project-update",
        },
      },
      {
        kind: "date",
        date: "2027-04-22",
        title: "PSR due to the MSBA",
        from: {
          meeting: "school-committee-2026-12-10",
          item: "jg-whittier-school-building-project-update",
        },
      },
    ],
  },
  {
    slug: "golden-hill-roof-replacement",
    title: "Golden Hill Roof Replacement",
    kind: "initiative",
    entries: [
      // January's appropriation is a date rather than an item: the Council
      // met and voted it, but nobody has written that sitting up, so there is
      // no page for an item entry to link. The order of 20 October is where
      // the city says it happened and what it was for, which is what `from`
      // names. Writing 13 January up turns this into an ordinary item entry.
      {
        kind: "date",
        date: "2026-01-13",
        title: "$300,000 appropriated for feasibility study and schematic design costs",
        from: {
          meeting: "city-council-2026-10-20",
          item: "golden-hill-roof-replacement-bonds",
        },
      },
      {
        kind: "item",
        meeting: "city-council-2026-10-20",
        item: "golden-hill-roof-replacement-bonds",
        board: "City Council",
        number: "5.2",
        title: "Order to authorize borrowing",
      },
      // The Clerk placed this with the Gazette on 16 October and the paper
      // scheduled it for the 22nd, both off the confirmation in the packet.
      // The publication is the date a reader can act on, so it is the entry.
      {
        kind: "date",
        date: "2026-10-22",
        title: "The order published in the Haverhill Gazette's public notices",
        from: {
          meeting: "city-council-2026-10-20",
          item: "golden-hill-roof-replacement-bonds",
        },
      },
      // The ten days having run, the order is back under Unfinished Business,
      // its filing of 21 October printed beside it, for the Council to vote.
      {
        kind: "item",
        meeting: "city-council-2026-11-17",
        item: "golden-hill-roof-replacement-bonds",
        board: "City Council",
        number: "17.1",
        title: "Order returns for the Council's vote",
      },
    ],
  },
  {
    // Filed as a zoning petition rather than a study, but "initiative" is the
    // menu's group for a matter followed across sittings, which this is: it is
    // continued from one Council sitting to the next, with the Planning Board's
    // hearing between two of them.
    slug: "pentucket-north-planned-development-district",
    title: "Pentucket North Planned Development District",
    kind: "initiative",
    entries: [
      {
        kind: "item",
        meeting: "city-council-2026-06-30",
        item: "pentucket-north-planned-development-district",
        board: "City Council",
        number: "12.3",
        title: "Referred to the Planning Board, with a hearing set for August 25",
      },
      {
        kind: "item",
        meeting: "city-council-2026-08-25",
        item: "pentucket-north-planned-development-district",
        board: "City Council",
        number: "10.2",
        title: "Hearing continued to October 27",
      },
      {
        kind: "item",
        meeting: "planning-board-2026-09-09",
        item: "pentucket-north-planned-development-district",
        board: "Planning Board",
        number: "",
        title: "Continued public hearing",
      },
      {
        kind: "item",
        meeting: "planning-board-2026-10-14",
        item: "pentucket-north-planned-development-district",
        board: "Planning Board",
        number: "",
        title: "Recommended for approval, with conditions",
      },
      {
        kind: "item",
        meeting: "city-council-2026-10-27",
        item: "pentucket-north-planned-development-district",
        board: "City Council",
        number: "10.2",
        title: "Public hearing",
      },
      {
        kind: "item",
        meeting: "city-council-2026-12-01",
        item: "pentucket-north-planned-development-district",
        board: "City Council",
        number: "10.1",
        title: "Continued public hearing",
      },
    ],
  },
  {
    slug: "battery-energy-storage-systems-ordinance",
    title: "Battery Energy Storage Systems Ordinance",
    kind: "initiative",
    entries: [
      // The January hearing on the ordinance of 2025 is not on this timeline:
      // it is Doc. 5-B, a different submission, which the City Solicitor asked
      // the Council to table indefinitely when she sent this one.
      {
        kind: "date",
        date: "2026-03-24",
        title: "Filed for 14 days, with a Council hearing set for May 19",
        from: {
          meeting: "city-council-2026-10-27",
          item: "battery-energy-storage-systems-ordinance",
        },
      },
      {
        kind: "date",
        date: "2026-05-19",
        title: "Hearing continued to July 14, and sent to the Planning and Development Committee",
        from: {
          meeting: "city-council-2026-10-27",
          item: "battery-energy-storage-systems-ordinance",
        },
      },
      // The Chairperson's letter behind this announcement names Doc. 21-B as
      // the committee's one matter, and the packet carries the ordinance's file.
      {
        kind: "item",
        meeting: "city-council-2026-06-30",
        item: "planning-development-committee-meeting",
        board: "City Council",
        number: "15.2",
        title: "Planning and Development Committee meeting announced for July 7",
      },
      {
        kind: "item",
        meeting: "city-council-2026-07-14",
        item: "battery-energy-storage-systems-ordinance",
        board: "City Council",
        number: "10.2",
        title: "Hearing continued to August 25",
      },
      {
        kind: "item",
        meeting: "city-council-2026-08-25",
        item: "battery-energy-storage-systems-ordinance",
        board: "City Council",
        number: "10.1",
        title: "Hearing continued to September 15",
      },
      {
        kind: "item",
        meeting: "city-council-2026-09-15",
        item: "battery-energy-storage-systems-ordinance",
        board: "City Council",
        number: "10.3",
        title: "Hearing continued to October 27",
      },
      {
        kind: "item",
        meeting: "planning-board-2026-10-14",
        item: "battery-energy-storage-systems-ordinance",
        board: "Planning Board",
        number: "",
        title: "Public hearing",
      },
      {
        kind: "item",
        meeting: "city-council-2026-10-27",
        item: "battery-energy-storage-systems-ordinance",
        board: "City Council",
        number: "10.3",
        title: "Public hearing",
      },
      {
        kind: "item",
        meeting: "city-council-2026-10-27",
        item: "battery-energy-storage-systems-ordinance-hilldale-ave",
        board: "City Council",
        number: "10.4",
        title: "Hilldale Avenue location",
      },
      {
        kind: "item",
        meeting: "city-council-2026-12-01",
        item: "battery-energy-storage-systems-ordinance-hilldale-ave",
        board: "City Council",
        number: "10.3",
        title: "Continued public hearing, Hilldale Avenue location",
      },
      {
        kind: "item",
        meeting: "city-council-2026-12-15",
        item: "battery-energy-storage-systems-ordinance-hilldale-ave",
        board: "City Council",
        number: "10.2",
        title: "Continued public hearing, Hilldale Avenue location",
      },
    ],
  },
  /**
   * The 27 Marshland Street special permit, registered after the fact.
   *
   * It is the case that showed where the transcriber's project test cannot be
   * applied. §6 of `transcribe-meeting.md` asks, of every item, whether it
   * advances something running across more than one sitting -- but a special
   * permit at its first hearing may equally be heard and decided that
   * evening, so at the moment the question is put there is nothing to answer
   * it with. All three of these pages were written before the rule existed
   * (it landed 2026-10-25), and the rule would not have caught the first of
   * them even afterwards.
   *
   * **A continuance is the first evidence the matter spans sittings**, which
   * is why that is where the promotion belongs now, and why
   * `update-continuances.mjs` does it rather than the transcriber.
   */
  {
    slug: "marshland-st-special-permit",
    title: "27 Marshland Street Special Permit",
    kind: "initiative",
    entries: [
      // The Council set the hearing on 28 July, a sitting with no page here;
      // the vote is recorded on the back of Document # 21-J, which the
      // 15 September packet carries, so that is the item it is read off.
      {
        kind: "date",
        date: "2026-07-28",
        title: "Hearing set for September 15",
        from: { meeting: "city-council-2026-09-15", item: "marshland-st-special-permit" },
      },
      // The titles are the step each sitting is in the permit's progress, not
      // the agenda's name for the item -- which is the same sentence at all
      // three, the application's own description.
      {
        kind: "item",
        meeting: "city-council-2026-09-15",
        item: "marshland-st-special-permit",
        board: "City Council",
        number: "Doc 21-J",
        title: "Continued at the applicant's request",
      },
      {
        kind: "item",
        meeting: "city-council-2026-10-06",
        item: "marshland-st-special-permit",
        board: "City Council",
        number: "Doc 21-J",
        title: "Continued for the applicant to answer the departments",
      },
      {
        kind: "item",
        meeting: "city-council-2026-10-20",
        item: "marshland-st-special-permit",
        board: "City Council",
        number: "Doc 21-J",
        title: "Revised plans, and the answers to the departments",
      },
    ],
  },
  /**
   * Mariam's Cottage, a bed and breakfast at 421 East Broadway: heard on 30
   * June 2026 and continued for a modified proposal, then continued again at
   * the applicant's request. The 28 July continuance falls on a sitting with
   * no page here, so it is a date read off a later item, the 25 August
   * agenda's "Continued from July 28, 2026". The Zoning Board of Appeals'
   * hearing of 16 December is the variance from the owner occupancy
   * requirement that counsel's letter of 18 August told the Council the
   * applicants would seek; that board numbers nothing on its agenda.
   */
  {
    slug: "mariams-cottage-special-permit",
    title: "Mariam's Cottage Special Permit",
    kind: "initiative",
    entries: [
      {
        kind: "item",
        meeting: "city-council-2026-06-02",
        item: "mariams-cottage-special-permit",
        board: "City Council",
        number: "10.1",
        title: "Continued to June 30 at the applicant's request",
      },
      {
        kind: "item",
        meeting: "city-council-2026-06-30",
        item: "mariams-cottage-special-permit",
        board: "City Council",
        number: "10.2",
        title: "Heard, and continued to July 28 for a modified proposal",
      },
      {
        kind: "date",
        date: "2026-07-28",
        title: "Continued to August 25",
        from: { meeting: "city-council-2026-08-25", item: "mariams-cottage-special-permit" },
      },
      {
        kind: "item",
        meeting: "city-council-2026-08-25",
        item: "mariams-cottage-special-permit",
        board: "City Council",
        number: "10.4",
        title: "Continued to September 22 at the applicant's request",
      },
      {
        kind: "item",
        meeting: "city-council-2026-09-22",
        item: "mariams-cottage-special-permit",
        board: "City Council",
        number: "10.1",
        title: "Continued hearing",
      },
      {
        kind: "item",
        meeting: "zoning-board-of-appeals-2026-12-16",
        item: "421-east-broadway-maryam-salehi-ala",
        board: "Zoning Board of Appeals",
        number: "",
        title: "Variance from the owner occupancy requirement",
      },
    ],
  },
  /**
   * The ordinance restricting e-bikes and scooters, from the evening the
   * Council discussed them and sent the matter to committee (Doc. 33-F) to
   * the ordinance the Mayor filed in September. The Public Safety Committee
   * sitting of 29 July between them has no item page to be a step.
   */
  {
    slug: "recreational-motorized-vehicles-ordinance",
    title: "Recreational Motorized Vehicles Ordinance",
    kind: "initiative",
    entries: [
      {
        kind: "item",
        meeting: "city-council-2026-06-30",
        item: "micromobility-safety",
        board: "City Council",
        number: "5.4",
        title: "Discussed, and sent to committee",
      },
      {
        kind: "item",
        meeting: "city-council-2026-09-22",
        item: "recreational-motorized-vehicles-ordinance",
        board: "City Council",
        number: "5.1",
        title: "Ordinance filed",
      },
      {
        kind: "item",
        meeting: "city-council-2026-10-06",
        item: "recreational-motorized-vehicles-ordinance",
        board: "City Council",
        number: "16.1",
        title: "Unfinished business",
      },
    ],
  },
  /**
   * The fiscal impact analysis Barrett Planning Group prepared for the Council,
   * followed from the progress report of 9 December 2025 to the Planning and
   * Development Committee it was sent to that evening as Doc. 85-E. Where the
   * study itself was commissioned is not on the site: the Mayor's letter calls
   * it "prepared for Council" and says no more.
   */
  {
    slug: "fiscal-impact-analysis",
    title: "Fiscal Impact Analysis",
    kind: "initiative",
    entries: [
      {
        kind: "item",
        meeting: "city-council-2025-12-09",
        item: "fiscal-impact-analysis-progress-report",
        board: "City Council",
        number: "5.4",
        title: "Progress report, sent to committee",
      },
      {
        kind: "item",
        meeting: "planning-and-development-committee-2026-11-09",
        item: "fiscal-impact-analysis-progress-report",
        board: "Planning and Development Committee",
        number: "Doc.85-e",
        title: "Committee review",
      },
    ],
  },
  /**
   * The 233 Winter Street special permit: heard on 7 October 2025, continued,
   * and granted on conditions on 9 December. The 7 October sitting has no page
   * here, so its continuance is a date read off the cover sheet the 9 December
   * packet carries ("CONTINUE TO DECEMBER 9, 2025 / IN CITY COUNCIL: October
   * 7, 2025"), the way the Marshland Street permit's hearing date is read off
   * its Document # 21-J. Decided, so archived: the menu shows what is still
   * before somebody.
   */
  {
    slug: "233-winter-st-special-permit",
    title: "233 Winter Street Special Permit",
    kind: "initiative",
    archived: true,
    entries: [
      {
        kind: "date",
        date: "2025-10-07",
        title: "Hearing opened, continued to December 9",
        from: { meeting: "city-council-2025-12-09", item: "233-winter-st-special-permit" },
      },
      {
        kind: "item",
        meeting: "city-council-2025-12-09",
        item: "233-winter-st-special-permit",
        board: "City Council",
        number: "10.1",
        title: "Granted, with conditions",
      },
    ],
  },
  /**
   * Klin Thai Haverhill at 56 Locust Street, which holds its licences but has
   * not opened: called in on 3 September 2026 to say why, and continued from
   * sitting to sitting since. Registered at the third sitting -- three being
   * the point at which a matter the Commission keeps returning to is followed
   * as one thing rather than read item by item. The 3 September sitting has
   * no page here, so it is a date read off the November 5 agenda's "Continued
   * from September 3, 2026 meeting".
   */
  {
    slug: "klin-thai-status-of-business",
    title: "Klin Thai Haverhill Status of Business",
    kind: "initiative",
    entries: [
      {
        kind: "date",
        date: "2026-09-03",
        title: "Called in to explain why it has not opened, continued to November 5",
        from: { meeting: "license-commission-2026-11-05", item: "klin-thai-status-of-business" },
      },
      {
        kind: "item",
        meeting: "license-commission-2026-11-05",
        item: "klin-thai-status-of-business",
        board: "License Commission",
        number: "3.1",
        title: "Continued to December 3",
      },
      {
        kind: "item",
        meeting: "license-commission-2026-12-03",
        item: "klin-thai-status-of-business",
        board: "License Commission",
        number: "3.1",
        title: "Continued discussion",
      },
    ],
  },
  /**
   * The Flock license plate readers, and the ordinance the Council asked for
   * to govern them: presented to the Council on 11 August 2026, which sent
   * the matter both to the City Solicitor for an ordinance and to the Public
   * Safety Committee; heard by that committee on 12 November over the
   * Solicitor's ALPR draft; asked after again on 1 December; and on 8
   * December back as a broader surveillance technology ordinance the
   * committee requested, beside the committee's minutes. Registered at that
   * fourth sitting -- the third, 1 December, should have done it.
   */
  {
    slug: "surveillance-technology-ordinance",
    title: "Surveillance Technology Ordinance",
    kind: "initiative",
    entries: [
      {
        kind: "item",
        meeting: "city-council-2026-08-11",
        item: "flock-cameras",
        board: "City Council",
        number: "5.1",
        title: "Flock presented; ordinance requested, referred to Public Safety",
      },
      {
        kind: "item",
        meeting: "public-health-safety-works-committee-2026-11-12",
        item: "flock-cameras",
        board: "Public Health, Safety & Works Committee",
        number: "Doc. 32-I",
        title: "Committee reviews the draft ALPR ordinance",
      },
      {
        kind: "item",
        meeting: "city-council-2026-12-01",
        item: "flock-cameras",
        board: "City Council",
        number: "15.3",
        title: "Update requested on cancelling the Flock contract",
      },
      {
        kind: "item",
        meeting: "city-council-2026-12-08",
        item: "surveillance-technology-ordinance",
        board: "City Council",
        number: "5.1.1",
        title: "Surveillance technology ordinance filed",
      },
      {
        kind: "item",
        meeting: "city-council-2026-12-08",
        item: "public-safety-committee-minutes",
        board: "City Council",
        number: "15.2",
        title: "Committee's minutes and recommendation submitted",
      },
      {
        kind: "item",
        meeting: "city-council-2026-12-15",
        item: "flock-cameras",
        board: "City Council",
        number: "15.1",
        title: "Update requested; vote proposed to cover the cameras until removed",
      },
    ],
  },
  /**
   * The temporary moratorium on battery energy storage systems, Doc. 21-L: a
   * petition by request of the City Council, its hearing set on 17 November
   * 2026, opened on 1 December and continued to 15 December by a 5-4 vote
   * the City Solicitor was then asked to rule on. Registered at that third
   * sitting. Kept apart from the BESS ordinance itself, a different
   * document that would permit such systems where this would stop them for
   * twenty-four months.
   */
  {
    slug: "battery-energy-storage-systems-moratorium",
    title: "Battery Energy Storage Systems Moratorium",
    kind: "initiative",
    entries: [
      {
        kind: "item",
        meeting: "city-council-2026-11-17",
        item: "battery-energy-storage-systems-moratorium",
        board: "City Council",
        number: "12.1",
        title: "Hearing set for December 1",
      },
      {
        kind: "item",
        meeting: "city-council-2026-12-01",
        item: "battery-energy-storage-systems-moratorium",
        board: "City Council",
        number: "10.2",
        title: "Public hearing, continued to December 15",
      },
      // Read off the Planning Director's letter of the same day, which this
      // packet carries.
      {
        kind: "date",
        date: "2026-11-30",
        title: "Planning Board's favorable recommendation",
        from: {
          meeting: "city-council-2026-12-15",
          item: "battery-energy-storage-systems-moratorium",
        },
      },
      {
        kind: "item",
        meeting: "city-council-2026-12-15",
        item: "battery-energy-storage-systems-moratorium",
        board: "City Council",
        number: "10.1",
        title: "Continued public hearing",
      },
    ],
  },
  /**
   * Folding the Medical Marijuana Overlay District and the Licensed Marijuana
   * Establishment Overlay Zone into one Marijuana Overlay District: proposed
   * by three councilors on 22 September 2026, sent to the Planning and
   * Development Committee as Doc. 44-a and taken up there on 9 November, and
   * back before the Council on 15 December as the Planning Director's
   * petition for a hearing on 26 January 2027. Registered at that third
   * sitting.
   */
  {
    slug: "marijuana-overlay-consolidation",
    title: "Marijuana Overlay District Consolidation",
    kind: "initiative",
    entries: [
      {
        kind: "item",
        meeting: "city-council-2026-09-22",
        item: "marijuana-overlay-consolidation",
        board: "City Council",
        number: "15.1",
        title: "Consolidation proposed; sent to Planning and Development",
      },
      {
        kind: "item",
        meeting: "planning-and-development-committee-2026-11-09",
        item: "marijuana-overlay-consolidation",
        board: "Planning and Development Committee",
        number: "Doc. 44-a",
        title: "Committee takes up the consolidation",
      },
      {
        kind: "item",
        meeting: "city-council-2026-12-15",
        item: "marijuana-overlay-consolidation",
        board: "City Council",
        number: "12.1",
        title: "Planning Director requests a hearing",
      },
      {
        kind: "date",
        date: "2027-01-26",
        title: "City Council hearing",
        from: { meeting: "city-council-2026-12-15", item: "marijuana-overlay-consolidation" },
      },
    ],
  },
]

/** The date an entry falls on: a sitting's is the tail of its meeting id. */
export function entryDate(entry: Entry): string {
  return entry.kind === "item" ? entry.meeting.slice(-10) : entry.date
}

/**
 * The fragment an entry answers to on its project's page. An agenda item's is
 * its own URL's last two segments, so it is unique and readable in an address
 * bar; a date's is never linked to, but takes one anyway so every entry can be
 * pointed at.
 */
export function entryId(entry: Entry): string {
  return entry.kind === "item"
    ? `${entry.meeting}-${entry.item}`
    : `${entry.date}-${entry.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")}`
}

/** A project's entries in date order, agenda items ahead of dates on the same day. */
export function timeline(project: Project): Entry[] {
  return project.entries
    .map((entry, i) => ({ entry, i }))
    .sort(
      (a, b) =>
        entryDate(a.entry).localeCompare(entryDate(b.entry)) ||
        Number(a.entry.kind === "date") - Number(b.entry.kind === "date") ||
        a.i - b.i,
    )
    .map(({ entry }) => entry)
}

/**
 * The last day an entry covers: a run of days like early voting ends on its
 * `through`, anything else on its own date.
 */
export function entryEnd(entry: Entry): string {
  return entry.kind === "date" && entry.through ? entry.through : entryDate(entry)
}

/**
 * A timeline's entries split at today, in the order `timeline` gives them.
 *
 * What is behind a reader is the record, which the page has to carry but which
 * few come for; what is ahead is the part they can still act on, so the page
 * shows that and folds the rest away. An entry is past only once its last day
 * has gone -- early voting is still ahead on the day it ends -- and a sitting
 * today is not yet past either, so the agenda item that set a deadline stays
 * in view on the day it is read out.
 */
export function splitAtToday(
  entries: Entry[],
  today: string,
): { past: Entry[]; upcoming: Entry[] } {
  return {
    past: entries.filter((entry) => entryEnd(entry) < today),
    upcoming: entries.filter((entry) => entryEnd(entry) >= today),
  }
}

/** Every project an agenda item is on, with the entry naming it. */
export function projectsOf(
  meeting: string,
  item: string,
): { project: Project; entry: ItemEntry }[] {
  return PROJECTS.flatMap((project) =>
    project.entries
      .filter((e): e is ItemEntry => e.kind === "item" && e.meeting === meeting && e.item === item)
      .map((entry) => ({ project, entry })),
  )
}

/**
 * Where an agenda's own line for an item should point.
 *
 * An item that is part of a project opens the project, on its own entry: a
 * reader following the agenda wants to see what the item is a step in, and
 * the project page puts that step in the context of every other, with the
 * item's own write-up one click further on its timeline. An item that is in
 * no project opens its write-up, as every item did before projects existed.
 *
 * A project page rather than the item page even though the item page still
 * exists: the agenda used to hand the reader the warrant's seven pages, when
 * the reader who clicks "Election Warrant" from an agenda wants to know where
 * they vote and what is on the ballot -- which the project answers and the
 * warrant only implies.
 */
export function agendaHref(meeting: string, item: string): string {
  const [first] = projectsOf(meeting, item)
  return first
    ? Router.project(first.project.slug, entryId(first.entry))
    : Router.meetingItem(meeting, item)
}
