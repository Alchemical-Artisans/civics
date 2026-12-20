import { POPULATION_SOURCE } from "$lib/population"
import { RESERVOIR_SOURCE } from "$lib/reservoir-levels"
import { Router } from "$lib/router"
import { WATER_USAGE_SOURCE } from "$lib/water-usage"

/**
 * Every source the drought guide links, in one place, for its References
 * section -- plus each file of the radial collector well DEIR's appendix,
 * which the guide links only in part but a reader checking the history
 * should be able to reach whole.
 *
 * **`title` is the source's own**, copied from the page's title or the
 * document's cover, exactly as printed, and drawn in quotation marks. Where
 * a source's own title could not be read -- mass.gov and New Hampshire DES
 * refuse automated requests, and a Facebook share link shows nothing without
 * signing in -- there is no `title`, and `description` alone says what it is.
 * `description` is ours: what kind of source it is and who published it,
 * neutrally, and nothing about what the guide draws from it.
 *
 * **`references.spec.ts` fails when a link is missing from here**: every
 * outside address and stored reference in `+page.svelte` and `timeline.ts`
 * must have an entry, so a source added to the prose cannot go unlisted.
 * Addresses are compared without their `#page=` or other fragment, a
 * document cited at several pages being one source.
 *
 * Where a chart already names its source in `$lib`, the entry reads it from
 * there, so the two cannot disagree -- the reservoir sheet above all, whose
 * address changes every time the Water Department publishes a new one.
 */
export type Reference = {
  href: string
  /** The source's own title, verbatim. Absent where it could not be read. */
  title?: string
  description: string
  /** A page on this site, linked as navigation rather than opened in a new tab. */
  internal?: boolean
  /** Other addresses of the same document, which the guide also links. */
  also?: string[]
  /** Files grouped under this one: Appendix D's six studies. */
  parts?: Reference[]
}

export type ReferenceGroup = { heading: string; entries: Reference[] }

const video = (slug: string) => `http://haverhillcommunitytv.org/video/${slug}`
const appendix = (file: string) => Router.storedReference(`radial-collector-well-deir/${file}`)

export const REFERENCES: ReferenceGroup[] = [
  {
    heading: "City of Haverhill",
    entries: [
      {
        href: "https://www.haverhillma.gov/living-here/waterwastewater-services/water-supply-emergency-current-status-projects",
        title: "Water Supply Emergency: Current Status, Projects",
        description: "Web page, City of Haverhill Water/Wastewater Services.",
      },
      {
        href: "https://www.haverhillma.gov/living-here/waterwastewater-services/water-supply-emergency-current-status-projects/frequently-asked-questions",
        title: "Frequently Asked Questions",
        description:
          "Web page on the water supply emergency, City of Haverhill Water/Wastewater Services.",
      },
      {
        href: "https://www.haverhillma.gov/living-here/waterwastewater-services/water-supplydrought-information/",
        title: "Ban on Non-Essential Outdoor Water Use",
        description: "Web page, City of Haverhill Water/Wastewater Services.",
      },
      {
        href: RESERVOIR_SOURCE.latest.url,
        title: "Reservoir Water Levels",
        description: "Daily reservoir level sheet (PDF), City of Haverhill Water Department.",
      },
      {
        href: "https://www.haverhillma.gov/living-here/projects-of-public-interest/temporary-water-supply-connection-radial-collector-well/",
        title: "Radial Collector Well",
        description: "Project page, City of Haverhill.",
      },
      {
        href: "https://www.haverhillma.gov/living-here/projects-of-public-interest/methuen-water-connection/",
        title: "Methuen Water Connection",
        description: "Project page, City of Haverhill.",
      },
      {
        href: "https://www.haverhillma.gov/news/posts/haverhill-mayor-takes-proactive-steps-to-address-water-supply-emergency/",
        title: "HAVERHILL MAYOR TAKES PROACTIVE STEPS TO ADDRESS WATER SUPPLY EMERGENCY",
        description: "News release, City of Haverhill.",
      },
      {
        href: "https://www.haverhillma.gov/news/posts/haverhill-mayor-shares-progress-update-on-projects-to-replenish-city-s-water-supply/",
        title: "Water Supply Projects Progress Update 12-9-26",
        description: "News release, City of Haverhill.",
      },
      {
        href: WATER_USAGE_SOURCE.slideshow.url,
        title: "Water Supply Status Update",
        description:
          "Slide presentation (PowerPoint) to the City Council, September 15, 2026, City of Haverhill.",
      },
      {
        href: "https://www.haverhillma.gov/media/lkbnzone/meetingwatersupplyneeds.pdf",
        title: "Meeting Water Supply Needs Now and into the Future",
        description: "Handout (PDF), City of Haverhill.",
      },
      {
        href: Router.reference("cy25-water-usage.xlsx"),
        title: "CY25 WATER USAGE",
        description:
          "Spreadsheet of calendar year 2025 water use by sector, provided by a city councillor; not published by the city online. Copy hosted on this site.",
      },
      {
        href: "https://ecode360.com/52046353",
        title: "Method of determining a State of Water Supply Conservation.",
        description: "Code of the City of Haverhill, § 250-25.2, on eCode360.",
      },
      {
        href: Router.meetingItem(
          "city-council-2026-12-08",
          "building-permit-and-water-connection-moratoriums",
        ),
        description:
          "City Council agenda item, December 8, 2026, on moratoriums on building permits and water connections. Transcription on this site.",
        internal: true,
      },
    ],
  },
  {
    heading: "City Council recordings",
    // HC Media's own titles, as each video page prints them -- they differ in
    // shape from one sitting to the next, so each is spelled out.
    entries: [
      [
        "haverhill-city-council-meeting-march-10-2026",
        "Haverhill City Council Meeting - March 10, 2026",
      ],
      [
        "haverhill-city-council-planning-development-meeting-march-30-2026",
        "Haverhill City Council Planning & Development Meeting - March 30, 2026",
      ],
      [
        "haverhill-city-council-meeting-june-2-2026",
        "Haverhill City Council Meeting - June 2, 2026",
      ],
      [
        "haverhill-city-council-meeting-september-15-2026",
        "Haverhill City Council Meeting - September 15, 2026",
      ],
      [
        "haverhill-city-council-meeting-october-6-2026",
        "Haverhill City Council Meeting - October 6, 2026",
      ],
      [
        "haverhill-city-council-planning-development-committee-meeting-october-19-2026",
        "Haverhill City Council, Planning and Development Committee Meeting - October 19, 2026",
      ],
      [
        "haverhill-city-council-meeting-december-01-2026",
        "Haverhill City Council Meeting - December 01, 2026",
      ],
      [
        "haverhill-city-council-meeting-december-15-2026",
        "Haverhill City Council Meeting - December 15, 2026",
      ],
    ].map(([slug, title]) => ({
      href: video(slug),
      title,
      description: "Video recording, HC Media (Haverhill Community Television).",
    })),
  },
  {
    heading: "Merrimack River Radial Collector Well environmental review",
    entries: [
      {
        href: Router.storedReference("merrimack-river-radial-collector-well-deir-eea-15773.pdf"),
        title: "Merrimack River Radial Collector Well",
        description:
          "Draft Environmental Impact Report, EEA #15773, City of Haverhill, September 2022. Obtained by public records request; copy hosted on this site.",
      },
      {
        href: appendix("appendix-a-brp-ws-17.pdf"),
        title: "Appendix A BRP WS-17",
        description: "Appendix to the Draft Environmental Impact Report (PDF).",
      },
      {
        href: appendix("appendix-b-deir-certificate.pdf"),
        title: "Appendix B DEIR Certificate",
        description: "Appendix to the Draft Environmental Impact Report (PDF).",
      },
      {
        href: appendix("appendix-c-haverhill-city-council-funding-approval.pdf"),
        title: "Appendix C Haverhill City Council Funding Approval",
        description: "Appendix to the Draft Environmental Impact Report (PDF).",
      },
      {
        href: appendix("appendix-d-past-studies.pdf"),
        title: "Appendix D Past Studies",
        description:
          "Appendix to the Draft Environmental Impact Report (PDF), all six studies in one file.",
        parts: [
          {
            href: appendix("appendix-d-1-improvements-to-haverhill-water-system-1971.pdf"),
            title: "D-1: Improvements to Haverhill Water System (1971)",
            description: "Study by Camp Dresser & McKee (PDF).",
          },
          {
            href: appendix(
              "appendix-d-2-recommended-priorities-for-water-supply-and-distribution-improvements-1987.pdf",
            ),
            title:
              "D-2: Recommended Priorities for Water Supply and Distribution Improvements (1987)",
            description:
              "Letter report by Whitman & Howard, Inc., with its 1979 report and letters (PDF).",
          },
          {
            href: appendix(
              "appendix-d-3-water-distribution-system-capital-improvements-program-1996.pdf",
            ),
            title: "D-3: Water Distribution System Capital Improvements Program (1996)",
            description: "Draft report by Camp Dresser & McKee (PDF).",
          },
          {
            href: appendix(
              "appendix-d-4-feasibility-of-reactivation-johnsons-pond-versus-merrimack-river-intake-2000.pdf",
            ),
            title:
              "D-4: Feasibility of Reactivation Johnsons Pond Versus Merrimack River Intake (2000)",
            description: "Study by Earth Tech (PDF).",
          },
          {
            href: appendix("appendix-d-5-comprehensive-water-system-master-plan-2010.pdf"),
            title: "D-5: Comprehensive Water System Master Plan (2010)",
            description: "Master plan by Wright-Pierce (PDF).",
          },
          {
            href: appendix("appendix-d-6-water-supply-committees-report-2011.pdf"),
            title: "D-6: Water Supply Committee’s Report (2011)",
            description: "Report of the Water Supply Committee to the Mayor (PDF).",
          },
        ],
      },
      {
        href: appendix("appendix-e-merrimack-river-cross-section.pdf"),
        title: "Appendix E Merrimack River Cross-Section",
        description: "Appendix to the Draft Environmental Impact Report (PDF).",
      },
      {
        href: appendix("appendix-f-map-of-radial-collector-wells-in-the-united-states.pdf"),
        title: "Appendix F Map of Radial Collector Wells in the United States",
        description: "Appendix to the Draft Environmental Impact Report (PDF).",
      },
      {
        href: appendix("appendix-g-site-conditions-and-plans.pdf"),
        title: "Appendix G Site Conditions and Plans",
        description: "Appendix to the Draft Environmental Impact Report (PDF).",
      },
      {
        href: appendix("appendix-h-noaa-and-fema-maps.pdf"),
        title: "Appendix H NOAA and FEMA Maps",
        description: "Appendix to the Draft Environmental Impact Report (PDF).",
      },
      {
        href: appendix("appendix-i-environmental-resources-map.pdf"),
        title: "Appendix I Environmental Resources Map",
        description: "Appendix to the Draft Environmental Impact Report (PDF).",
      },
    ],
  },
  {
    heading: "State agencies",
    entries: [
      {
        href: Router.reference("haverhill-3128000-uao-edec-wma-2026-11-18.pdf"),
        title: "Water Supply Emergency Declaration and Order",
        description:
          "Letter and order to the Haverhill Water Department, UAO-00024440, November 18, 2026, Massachusetts Department of Environmental Protection. Copy hosted on this site; the city also publishes it.",
        also: [
          "https://media-001-us.cdn.govstack.com/haverhillma-003-us/media/4gmdh4pw/haverhill-3128000-uao-edec-wma-2026-11-18.pdf",
        ],
      },
      {
        href: "https://www.mass.gov/info-details/addressing-property-damage-from-beaver-activity",
        description:
          "Web page on property damage from beaver activity, Commonwealth of Massachusetts.",
      },
      {
        href: "https://www.mass.gov/info-details/public-water-supply-tools-resources-performance-standards",
        description:
          "Web page on public water supply performance standards, Commonwealth of Massachusetts.",
      },
      {
        href: "https://www.mwra.com/",
        title: "MWRA",
        description: "Home page, Massachusetts Water Resources Authority.",
      },
      {
        href: "https://www.des.nh.gov/news-and-media/state-announces-its-2026-fall-drawdown-lakes",
        description:
          "News release on the 2026 fall lake drawdowns, New Hampshire Department of Environmental Services.",
      },
    ],
  },
  {
    heading: "Federal agencies",
    entries: [
      {
        href: "https://pubs.usgs.gov/circ/1376/pdf/circ1376_barlow_report_508.pdf",
        title:
          "Streamflow Depletion by Wells—Understanding and Managing the Effects of Groundwater Pumping on Streamflow",
        description: "Circular 1376 (PDF), U.S. Geological Survey.",
      },
      {
        href: "https://pubs.usgs.gov/wri/wri004029/whole_report.pdf",
        title:
          "A Precipitation-Runoff Model for Analysis of the Effects of Water Withdrawals on Streamflow, Ipswich River Basin, Massachusetts",
        description: "Water-Resources Investigation Report 00-4029 (PDF), U.S. Geological Survey.",
      },
      {
        href: "https://www.epa.gov/sciencematters/how-do-beaver-dams-affect-water-quality",
        title: "How Do Beaver Dams Affect Water Quality?",
        description: "Web page, U.S. Environmental Protection Agency.",
      },
      {
        href: "https://www.epa.gov/sustainability/lean-water-toolkit-chapter-2",
        title: "Lean & Water Toolkit: Chapter 2",
        description: "Web page, U.S. Environmental Protection Agency.",
      },
      {
        href: "https://www.epa.gov/system/files/documents/2023-11/ws-commercial-bmp-watersenseatwork_section5.4_vehiclewashes.pdf",
        title: "WaterSense at Work Section 5.4: Vehicle Washes",
        description: "Guide (PDF), U.S. Environmental Protection Agency.",
      },
      {
        href: POPULATION_SOURCE.page,
        title: "City and Town Population Totals: 2020-2025",
        description: "Population estimates table, U.S. Census Bureau.",
      },
      {
        // The rainfall chart's own source link, `PRECIPITATION_SOURCE.portal`
        // in `$lib/server/precipitation`, which a page module cannot import.
        href: "https://xmacis.rcc-acis.org/",
        title: "xmACIS2",
        description: "Daily weather station records, RCC ACIS.",
      },
    ],
  },
  {
    heading: "Other",
    entries: [
      {
        href: "https://www.c2es.org/content/extreme-precipitation-and-climate-change/",
        title: "Extreme Precipitation and Climate Change",
        description: "Web page, Center for Climate and Energy Solutions.",
      },
      {
        href: "https://whav.net/2016/10/12/council-approves-river-well-plan-rates-to-increase-50/",
        title: "Council Approves River Well Plan; Rates to Increase 50%",
        description: "News article, WHAV, October 12, 2016.",
      },
      {
        href: "https://www.facebook.com/share/v/1FndbVQKTS/",
        description: "Video post on Facebook.",
      },
    ],
  },
]
