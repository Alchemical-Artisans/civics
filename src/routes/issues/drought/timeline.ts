import type { TimelineEntry } from "$lib/timeline"
import { Router } from "$lib/router"

/**
 * HC Media's recording of a sitting. Every meeting on this timeline links to
 * one of these.
 *
 * **The video rather than this site's own write-up**, which is what these
 * linked before. A reader following the timeline wants to watch the thing
 * being decided, and for most of these sittings the video is the only record
 * that carries it: the city's agenda names an item in six words and its
 * minutes record the vote, while what the Water Department actually said --
 * the slides, the figures, the questions councillors asked -- exists only in
 * the recording.
 *
 * Spelled `http://` because that is how the page's own prose links them and
 * the two must not disagree about where a citation points.
 */
const video = (slug: string) => `http://haverhillcommunitytv.org/video/${slug}`

/** Obtained by public records request; published nowhere online, so this is our copy. */
const deir = Router.storedReference("merrimack-river-radial-collector-well-deir-eea-15773.pdf")

/**
 * The past studies the DEIR summarises, each its own file cut out of its
 * Appendix D, so a step links the study and not the summary of it. One
 * constant each, because `scripts/lib/article-text.mjs` reads a timeline's
 * links off `const name = Router.storedReference("…")` for the page history.
 */
const d1 = Router.storedReference(
  "radial-collector-well-deir/appendix-d-1-improvements-to-haverhill-water-system-1971.pdf",
)
const d2 = Router.storedReference(
  "radial-collector-well-deir/appendix-d-2-recommended-priorities-for-water-supply-and-distribution-improvements-1987.pdf",
)
const d3 = Router.storedReference(
  "radial-collector-well-deir/appendix-d-3-water-distribution-system-capital-improvements-program-1996.pdf",
)
const d4 = Router.storedReference(
  "radial-collector-well-deir/appendix-d-4-feasibility-of-reactivation-johnsons-pond-versus-merrimack-river-intake-2000.pdf",
)
const d5 = Router.storedReference(
  "radial-collector-well-deir/appendix-d-5-comprehensive-water-system-master-plan-2010.pdf",
)
const d6 = Router.storedReference(
  "radial-collector-well-deir/appendix-d-6-water-supply-committees-report-2011.pdf",
)

/**
 * The drought as a sequence of dated acts, for the timeline beside the page.
 *
 * **Each entry carries the earliest minute the prose cites from that
 * sitting**, in the same "(timestamp h:mm:ss)" form the prose uses. HC
 * Media's player takes no time fragment, so a minute can only be printed and
 * sought to by hand -- and the earliest is the right one, because it is where
 * the item the entry names begins rather than wherever the article happened
 * to quote it from.
 *
 * **Entries that carry an estimate rather than a date have no link of their
 * own.** Late October was the expectation for the tiered-rates analysis and
 * nothing has confirmed it since, so it says "(unconfirmed)" and is dated the
 * way it was stated, to the part of a month rather than to a day. The Methuen
 * connection was the same until the city's release of November 17 moved it to
 * "by December", and it is dated to that month on the same terms. `dateLabel` is what keeps that: the entry needs a
 * real date to sort by, and printing "October 31, 2026" would turn an
 * estimate somebody gave in September into a day somebody set.
 *
 * The 2012 loan order uses the same mechanism for the opposite reason -- it
 * happened, and the city no longer publishes a record of it that far back,
 * so it carries the year it is known to and nothing closer.
 *
 * It is not in `$lib/projects.ts`, where a project's timeline lives, because
 * `/issues/drought` is not a project: `PROJECTS` is what the bar's Projects menu
 * lists, and putting the drought there would file it beside the elections
 * and the budget books as an undertaking the city is working through. It is
 * a subject this site reports on. So the entries sit beside the page that
 * draws them, the same as `spending/tables.ts` and the election's own
 * `election.ts`.
 */
export const DROUGHT_TIMELINE: TimelineEntry[] = [
  {
    id: "initial-plan-1971",
    title: "Drawing from the Merrimack River initially proposed",
    date: "1971-01-01",
    dateLabel: "1971",
    eyebrow: "CDM",
    href: d1,
  },
  {
    id: "merrimack-river-over-johnsons-pond-1987",
    title: "Merrimack River determined a better water source than Jonson's Pond",
    date: "1987-01-01",
    dateLabel: "1987",
    eyebrow: "Whitman & Howard, Inc",
    href: d2,
  },
  {
    id: "time-without-merrimack-limited-1996",
    title: "City's water supply expected to become inadequate by 2015",
    date: "1996-01-01",
    dateLabel: "1996",
    eyebrow: "CDM",
    href: d3,
  },
  {
    id: "johnsons-pond-infeasible-2000",
    title: "Johnson's Pond determined infeasible",
    date: "2000-01-01",
    dateLabel: "2000",
    eyebrow: "Earth Tech",
    href: d4,
  },
  {
    id: "master-plan-2010",
    title: "Water System Master Plan recommends exploring Merrimack River",
    date: "2010-01-01",
    dateLabel: "2010",
    eyebrow: "Wright-Pierce",
    href: d5,
  },
  {
    id: "water-supply-committee-formed-2011",
    title: "Water Supply Committee makes recommendations",
    date: "2011-01-01",
    dateLabel: "2011",
    eyebrow: "Mayor Fiorentini",
    href: d6,
  },
  {
    id: "initial-sites-identified-2012",
    title: "Initial exploration identified three sites",
    eyebrow: "Wright-Pierce",
    date: "2012-01-01",
    dateLabel: "2012",
    href: `${deir}#page=26`,
  },
  {
    id: "loan-order-2012",
    // The year and no more: the project "dates back to 2012", and the
    // sitting that approved the loan order is older than anything the city
    // publishes a document or a recording for.
    date: "2012-12-31",
    dateLabel: "2012",
    eyebrow: "City Council",
    title: "Property identified and a loan order approved",
  },
  {
    id: "sites-tested-2012-2014",
    title: "Testing identified 309 East Broadway",
    eyebrow: "Wright-Pierce",
    date: "2014-01-01",
    dateLabel: "2012-2014",
    href: `${deir}#page=26`,
  },
  {
    id: "loan-approved-2016",
    title: "City Council approves loan for radial collector well",
    date: "2016-10-11",
    eyebrow: "City Council",
    href: "https://whav.net/2016/10/12/council-approves-river-well-plan-rates-to-increase-50/",
  },
  {
    id: "large-test-well-2016",
    title: "10-inch test well constructed",
    eyebrow: "Wright-Pierce",
    date: "2016-12-31",
    dateLabel: "Late 2016",
    href: `${deir}#page=27`,
  },
  {
    id: "eminent-domain-deferred",
    date: "2026-03-10",
    eyebrow: "City Council",
    title: "Property acquisition deferred (timestamp 39:00)",
    href: video("haverhill-city-council-meeting-march-10-2026"),
  },
  {
    id: "ordinance-first-discussed",
    date: "2026-03-30",
    eyebrow: "Planning and Development Committee",
    title: "Water use ordinance first discussed (timestamp 19:23)",
    href: video("haverhill-city-council-planning-development-meeting-march-30-2026"),
  },
  {
    id: "radial-well-and-acquisition",
    date: "2026-06-02",
    eyebrow: "City Council",
    title: "Radial Collector Well presented and the acquisition approved (timestamp 13:06)",
    href: video("haverhill-city-council-meeting-june-2-2026"),
  },
  {
    id: "drought-update",
    date: "2026-09-15",
    eyebrow: "City Council",
    title: "Drought update (timestamp 29:17)",
    href: video("haverhill-city-council-meeting-september-15-2026"),
    // The Water Department's deck, which the city published only as
    // PowerPoint, months after the sitting.
    links: [
      {
        label: "Slideshow",
        href: "https://media-001-us.cdn.govstack.com/haverhillma-003-us/media/evpcyauo/26-sept-15-drought-emergency-powerpoint.pptx",
      },
    ],
  },
  {
    id: "ordinance-changes",
    date: "2026-10-06",
    eyebrow: "City Council",
    title: "Water use ordinance revisions approved (timestamp 41:29)",
    href: video("haverhill-city-council-meeting-october-6-2026"),
  },
  {
    id: "tiered-rates-due",
    // Sorted by the last day of the month it was expected in; printed as the
    // estimate it is. Nothing has been published since to confirm it.
    date: "2026-10-31",
    dateLabel: "Late October 2026",
    eyebrow: "Water Department",
    title: "Tiered rates analysis due (unconfirmed)",
  },
  {
    id: "broadway-pipe-installed",
    date: "2026-11-16",
    eyebrow: "Water Department",
    title: "Temporary above ground pipe installed",
    href: "https://www.haverhillma.gov/news/posts/haverhill-mayor-takes-proactive-steps-to-address-water-supply-emergency/",
  },
  {
    id: "emergency-declaration",
    date: "2026-11-18",
    eyebrow: "MassDEP",
    title: "Water Supply Emergency Declaration and Order issued",
    href: "https://media-001-us.cdn.govstack.com/haverhillma-003-us/media/4gmdh4pw/haverhill-3128000-uao-edec-wma-2026-11-18.pdf",
  },
  {
    id: "methuen-available",
    // The article's own basis: Methuen's treatment change was "estimated to
    // be approved by the end of October", and the connection waits on it.
    date: "2026-12-01",
    dateLabel: "December 2026",
    eyebrow: "Water Department",
    title: "Methuen water available",
  },
]
