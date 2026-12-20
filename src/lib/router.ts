/**
 * Every internal URL the site can produce, in one place.
 *
 * SvelteKit's `resolve()` from `$app/paths` does the same job, but it has been
 * unreliable in practice — most sharply when the site moved onto a `/<repo>`
 * base path for GitHub Pages, where a path that already carried the base got it
 * prepended a second time. A single class means there is exactly one place that
 * knows how a URL is spelled, callers name a route instead of retyping it, and
 * `base` is applied once, here.
 *
 * `base` is read at call time rather than captured at module load: with
 * `paths.relative` on (SvelteKit's default) it is a relative prefix that
 * changes per page during prerendering, so a cached copy would be wrong for
 * every page but the one that populated it.
 */
import { base } from "$app/paths"
import { TIMEZONE, easternDate, weekOf } from "./calendar"

/** Join the base path to a root-relative path, e.g. `/calendar`. */
const path = (route: `/${string}`): string => `${base}${route}`

/**
 * Where the excerpt store is served from, with no trailing slash.
 *
 * The excerpts are the one part of this site that is not in the repository.
 * There are 622 of them and they weigh 483 MB, which was 63% of a deploy
 * artifact that had reached 767 MB against GitHub Pages' 1 GB ceiling. That
 * is where it stopped publishing: two deploys in a row sat in `syncing_files`
 * for ten minutes and then aborted. So they live in a Google Cloud Storage
 * bucket, which is the only copy -- see `infra/` for the bucket and
 * `npm run excerpts:upload` for how a file gets into it.
 *
 * **A bucket of ours, which is not the same as the city's CDN.** The promise
 * the whole scrape rests on is that the reader's browser never talks to
 * haverhillma.gov, so that a page cannot be changed or taken down under us.
 * A store we own and upload to keeps that promise; hotlinking the city would
 * break it. What moved is where our copy is served from, not whose copy it
 * is.
 *
 * **It is an absolute URL, so `base` is not applied.** Every other route here
 * is a path on this site and goes through `path()`; these are not, and
 * prefixing a relative base to an absolute URL would corrupt it.
 *
 * This is the whole of what has to change to move the store. The site is
 * fully prerendered and rebuilt on every push, so editing this line and
 * pushing re-points every excerpt link on the site -- there is nothing to
 * migrate. Two follow-ons are already in view:
 *
 *   - `https://files.alchemicalartisans.com`, once a subdomain is pointed
 *     here. A plain CNAME to a bucket serves HTTP only, so that needs either
 *     Gandi's web forwarding (which does not document whether it keeps the
 *     path, and so has to be tested against a real excerpt URL before this
 *     line is changed), a proxy in front of the bucket, or an HTTPS load
 *     balancer.
 *   - the `excerpts/` prefix below, which is why the bucket is named for
 *     files rather than for excerpts: `static/references/` is a second small
 *     store of the same kind, and it can join this one under its own prefix
 *     without the URLs reading oddly.
 *
 * The bucket named here is the one `infra/main.tf` creates, and
 * `router.spec.ts` fails if the two ever disagree.
 */
const EXCERPT_ORIGIN = "https://storage.googleapis.com/haverhill-civics-files"

/** The issue guides that keep a page history, and where each lives. */
const ISSUE_PATHS = { drought: "/issues/drought", alpr: "/issues/ALPR" } as const
export type Issue = keyof typeof ISSUE_PATHS

export class Router {
  /** The landing page. */
  static home(): string {
    return path("/")
  }

  /** The map of the city's wards and precincts, with its place search. */
  static cityMap(): string {
    return path("/map")
  }

  /** The drought guide, linked from the bar's Issues menu. */
  static drought(): string {
    return path("/issues/drought")
  }

  /** The ALPR guide, listed in the bar's Issues menu. */
  static alpr(): string {
    return path("/issues/ALPR")
  }

  /** An issue guide by its directory name under `src/routes/issues/`. */
  static issue(slug: string): string {
    return path(`/issues/${slug}`)
  }

  /** The dev-only attention page, or one of its sections by fragment. */
  static attention(section?: string): string {
    return path(`/attention${section ? `#${section}` : ""}`)
  }

  /** The full diff of a cited page the issue watch reports changed, on the dev-only attention page. */
  static attentionSource(id: string): string {
    return path(`/attention/source/${id}`)
  }

  /**
   * A stored URL, made to open on whatever server is serving this page.
   *
   * The issue watch records a page of this site by its public address, which is
   * the right thing to keep in `leads.json` but the wrong thing to link from the
   * dev-only attention page: a page written since the last deploy is a 404 on
   * the public site and only exists on the dev server in front of the reader.
   * Any other URL is returned as it is.
   */
  static local(url: string): string {
    if (!url.startsWith(`${SITE}/`)) return url
    const u = new URL(url)
    return path(`${u.pathname}${u.search}${u.hash}` as `/${string}`)
  }

  /**
   * The month calendar of agendas and minutes, on whichever month is current.
   *
   * There is no bare `/calendar` page any more, the same way there is no bare
   * `/budget` — a reader wants a month, not an index, and the one worth
   * landing on by default is this one. `now` defaults to the real clock and
   * exists only so a test can pin a date rather than mocking the global one,
   * the same reason `easternDate` itself takes it.
   */
  static calendar(now: Date = new Date()): string {
    return Router.calendarMonth(easternDate(now).slice(0, 7))
  }

  /**
   * One month of the calendar. `key` is `monthKey`'s `YYYY-MM`, the format
   * every date helper in `calendar.ts` already uses — split into the two path
   * segments here rather than carried as a dash all the way through the app.
   */
  static calendarMonth(key: string): string {
    const [year, month] = key.split("-")
    return path(`/calendar/${year}/${month}`)
  }

  /**
   * One week of the calendar, Sunday to Saturday. Any date in the week will do:
   * it is moved back to that week's Sunday, which is the route's name.
   */
  static calendarWeek(date: string): string {
    return path(`/calendar/week/${weekOf(date)[0]}`)
  }

  /**
   * One sitting of one board: the page a calendar entry opens, and where a
   * write-up lives when somebody has made one. `id` is a `Meeting`'s id from
   * `$lib/calendar` -- the board slugged, then the date.
   *
   * A meeting with a hand-written page has a static route directory of that
   * name; every other meeting falls through to `[meeting]`, which lists the
   * city's own files. Same URL either way, which is the point.
   */
  static meeting(id: string): string {
    return path(`/calendar/meetings/${id}`)
  }

  /**
   * One item on a meeting's agenda, written up on a page of its own beneath
   * the meeting. `item` is the page's directory name.
   */
  static meetingItem(id: string, item: string): string {
    return path(`/calendar/meetings/${id}/${item}`)
  }

  /**
   * The strike-through copy of an amendment an agenda item carries, generated
   * here because the packet has none of its own -- see `$lib/redline`. Where
   * the packet does have one, the diff links to that excerpt instead.
   */
  static strikeThrough(id: string, item: string): string {
    return path(`/calendar/meetings/${id}/${item}/strike-through`)
  }

  /**
   * A project: one undertaking of the city's followed across every sitting
   * that touched it, rather than one sitting's worth of agenda. `slug` is the
   * project's directory name under `projects/`.
   *
   * `entry` is the id of one entry on the project's timeline -- what an agenda
   * item links back with, so the project opens on that item and highlights
   * it. A fragment rather than a query string, because the page is
   * prerendered and a fragment is the one part of a URL a static page can
   * answer to without a script: `:target` does the highlighting.
   */
  static project(slug: string, entry?: string): string {
    return path(`/projects/${slug}`) + (entry ? `#${entry}` : "")
  }

  /**
   * A page of a project other than its front one: one of the views its
   * front page shares a layout with, like an election's table of polling
   * places beside its map.
   */
  static projectPage(slug: string, name: string): string {
    return path(`/projects/${slug}/${name}`)
  }

  /** One precinct of an election project -- `id` is MassGIS's `"1-2"`. */
  static precinct(slug: string, id: string): string {
    return path(`/projects/${slug}/precincts/${id}`)
  }

  /**
   * A few pages lifted out of a document's PDF and published beside it, so an
   * item that rests on a letter or a plan can link to just that letter rather
   * than to a 200-page packet the reader then has to search.
   *
   * Stored under `excerpts/<meeting id>/` in the bucket `EXCERPT_ORIGIN`
   * names, which is where the comment on it explains why this is somebody
   * else's host and still our own copy.
   *
   * `name` may carry a directory of its own, `<item>/<document>`, for an item
   * whose packet is several separate documents rather than one.
   */
  static excerpt(id: string, name: string): string {
    return `${EXCERPT_ORIGIN}/excerpts/${id}/${name}.pdf`
  }

  /**
   * The same store, for a file that is not a PDF: `excerpt` appends `.pdf`
   * because almost everything the city publishes is one, and this takes the
   * filename whole instead.
   *
   * What it is for is a figure the city drew. `/issues/drought` shows the
   * Water Department's own Kenoza Lake chart rather than redrawing it, and
   * the image is served from our own store rather than the city's CDN, so the
   * page does not depend on a file the city can replace or move, which it
   * does. That it is now a bucket of ours rather than a directory of ours
   * changes nothing about that -- see `EXCERPT_ORIGIN`.
   */
  static excerptFile(id: string, file: string): string {
    return `${EXCERPT_ORIGIN}/excerpts/${id}/${file}`
  }

  /**
   * A source `excerpts/` has nowhere to put: `static/references/` is for a
   * file with no meeting to file it under. Two kinds so far -- a figure
   * lifted out of a published report that is nobody's in Haverhill, and a
   * record the city holds but publishes nowhere, which is how
   * `cy25-water-usage.xlsx` arrived: a councillor sent it, and the split
   * between residential and commercial use that `/issues/drought` quotes is in no
   * document on haverhillma.gov.
   *
   * It is here for the same reason `excerptFile` is -- a copy of ours, so the
   * page does not depend on a file its publisher can move. Unlike
   * `excerptFile` it is still served from the build and still carries the base
   * path: two files weighing 176 KB were no part of what made the excerpts
   * worth moving out, and `EXCERPT_ORIGIN` explains why the bucket is
   * nonetheless named for files rather than excerpts, so these could follow
   * under a prefix of their own if they ever grow. A copy also outlasts the asking:
   * the sheet is what a reader has to check the percentages against, and
   * there is no page anywhere to link instead. The page that shows one links
   * the report it came out of where there is one, so the figure can be read
   * against the text around it.
   *
   * Only for work that may be republished. The circular here is a U.S.
   * Geological Survey one, a work of the federal government and in the public
   * domain; the spreadsheet is the city's own water figures, a public record
   * of the government this site republishes. Anything under copyright gets a
   * link, not a copy.
   */
  static reference(file: string): string {
    return path(`/references/${file}`)
  }

  /**
   * A reference too large to ride in the build, kept in the bucket under the
   * `references/` prefix `EXCERPT_ORIGIN` set aside for it. The first is the
   * Merrimack River radial collector well DEIR, 2.4 MB, which came to the site
   * through a public records request and is published nowhere online -- so,
   * as with `reference`, our copy is the only one a reader can check against.
   * Uploaded by hand with `gcloud storage cp`; there is no sync script for
   * this prefix, the bucket being its only copy.
   */
  static storedReference(file: string): string {
    return `${EXCERPT_ORIGIN}/references/${file}`
  }

  /**
   * One fiscal year's budget book, written up here. `id` is a `FiscalYear`'s
   * id from `$lib/budget` -- `fy2027`.
   *
   * Only years somebody has written up have this page; a year that is still
   * just a PDF is linked straight to the city's copy from the header's menu of
   * years, so there is no generated route behind this the way `[meeting]` sits
   * behind a meeting. `/budget` itself is not a page -- the menu is the list.
   */
  static budgetBook(id: string): string {
    return path(`/budget/${id}`)
  }

  /**
   * One section of a budget book -- the unit its own table of contents is
   * built out of. `section` is the page's directory name.
   */
  static budgetSection(id: string, section: string): string {
    return path(`/budget/${id}/${section}`)
  }

  /**
   * One topic of the spending section -- Goals, Capital Planning and the
   * rest, each its own route under `spending/` now rather than a tab a
   * script switched, so one can be linked or bookmarked on its own. `slug` is
   * the topic's directory name; there is no bare `/spending` page at all,
   * since nothing but this method's own callers ever pointed at it.
   */
  static spendingTab(id: string, slug: string): string {
    return path(`/budget/${id}/spending/${slug}`)
  }

  /**
   * One topic of the revenue section -- Revenue Sources, State Aid and the
   * rest, the same split as `spendingTab` for the same reason: each its own
   * route under `revenue/` rather than a tab a script switched, so one can be
   * linked or bookmarked on its own. `slug` is the topic's directory name;
   * there is no bare `/revenue` page, since nothing but this method's own
   * callers ever pointed at it.
   */
  static revenueTab(id: string, slug: string): string {
    return path(`/budget/${id}/revenue/${slug}`)
  }

  /**
   * One capital project's own request -- its case, urgency and dollar
   * figure from pages 36 to 45, on a page of its own beneath Capital
   * Planning rather than run together with the seven category tables above
   * it. `slug` is the item's directory name, derived from the table row's
   * own label rather than the write-up's -- the two occasionally spell a
   * project differently, and the table row is what a reader actually clicks.
   */
  static capitalRequestItem(id: string, slug: string): string {
    return path(`/budget/${id}/spending/capital-planning/${slug}`)
  }

  /**
   * One term in a book's glossary, which is where a defined word in the city's
   * prose leads. The fragment is the term slugged, and the page puts that id on
   * every entry.
   */
  static glossaryTerm(id: string, slug: string): string {
    return path(`/budget/${id}/glossary#${slug}`)
  }

  /** The drought guide itself. */
  static droughtPage(): string {
    return path("/issues/drought")
  }

  /**
   * One recorded version of an issue guide, by its date (`2026-11-19`):
   * what it changed, and its whole text. There is no page listing them --
   * `VersionMenu` is the list.
   */
  static issueHistory(issue: Issue, version: string): string {
    return path(`${ISSUE_PATHS[issue]}/history/${version}`)
  }

  /**
   * A route on this site as a full URL on the canonical domain, for the few
   * places that need one a reader can carry elsewhere -- the `URL` and body of
   * an "add to calendar" event, say. `base` is deliberately not applied: this
   * is the public address, and the production deploy serves from the domain
   * root (`static/CNAME`), so a base path would only ever be a local build's.
   */
  static absolute(route: `/${string}`): string {
    return `${SITE}${route}`
  }

  /**
   * Any address a page hands to sharing, made fully qualified. A bare path
   * (`/issues/ALPR`) is meaningless once it leaves the site -- in a QR code it
   * is something a phone cannot open -- so `ShareButton` and `ShareMeta` pass
   * every address through here rather than trusting each page to have built an
   * absolute one. An address that already has a scheme is returned untouched.
   */
  static qualified(url: string): string {
    return /^[a-z][a-z0-9+.-]*:/i.test(url) ? url : Router.absolute(`/${url.replace(/^\/+/, "")}`)
  }

  /**
   * The public address of a meeting, or of one item on its agenda, for sharing:
   * what the posted link and the QR code carry out of the site. Absolute and
   * without `base`, for the reason `absolute` gives.
   */
  static sharedMeeting(id: string, item?: string): string {
    return Router.absolute(`/calendar/meetings/${id}${item ? `/${item}` : ""}`)
  }

  /**
   * The public address of a project, or of one page beneath it -- `page` is
   * the path after the slug, `polling-places` or `precincts/7-2` -- for the
   * same sharing a meeting gets, and absolute for the same reason.
   */
  static sharedProject(slug: string, page?: string): string {
    return Router.absolute(`/projects/${slug}${page ? `/${page}` : ""}`)
  }

  /**
   * Where each network takes a link to be posted. None of these is a route
   * here; they are the networks' own documented "share" addresses, spelled in
   * this class with the other outbound URL builders. `url` is the page being
   * shared and `text` the words to go with it.
   */
  static shareFacebook(url: string): string {
    return `https://www.facebook.com/sharer/sharer.php?${new URLSearchParams({ u: url })}`
  }

  static shareX(url: string, text: string): string {
    return `https://x.com/intent/post?${new URLSearchParams({ text, url })}`
  }

  /** Bluesky's composer takes one string, so the link goes in the post's text. */
  static shareBluesky(url: string, text: string): string {
    return `https://bsky.app/intent/compose?${new URLSearchParams({ text: `${text} ${url}` })}`
  }

  static shareLinkedIn(url: string): string {
    return `https://www.linkedin.com/sharing/share-offsite/?${new URLSearchParams({ url })}`
  }

  /**
   * Google Calendar's "create event" screen, prefilled. Not a route here; it
   * sits with the other outbound URL builders for the same reason `map` does.
   * Times are floating `YYYYMMDDTHHMMSS` with `ctz` naming the zone, or bare
   * `YYYYMMDD/YYYYMMDD` for an all-day sitting.
   */
  static googleCalendar(event: {
    title: string
    start: string
    end: string
    details: string
    location?: string
    allDay: boolean
  }): string {
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: event.title,
      dates: `${event.start}/${event.end}`,
      details: event.details,
    })
    if (event.location) params.set("location", event.location)
    if (!event.allDay) params.set("ctz", TIMEZONE)
    return `https://calendar.google.com/calendar/render?${params}`
  }

  /** Scaffolding from `sv create`, kept because the e2e suite drives it. */
  static demo(): string {
    return path("/demo")
  }

  /** As above. */
  static demoPlaywright(): string {
    return path("/demo/playwright")
  }

  /**
   * The city's own media page for a document. Not a route on this site, but it
   * is where a meeting page sends a document the city published but nobody has
   * transcribed, so it belongs with the other link builders rather than inline
   * in a template.
   *
   * A record's `pageUrl` is a path on the city's main site for everything the
   * listing and the board pages produce, and that is what `CITY` completes. An
   * agenda read off a meeting notice carries the notice's own URL instead --
   * the events calendar is a different host, `events.haverhillma.gov` -- so an
   * absolute one is already finished and is passed through. Prefixing it would
   * build a link to a page that does not exist.
   */
  static cityPage(pageUrl: string): string {
    return /^https?:\/\//.test(pageUrl) ? pageUrl : `${CITY}${pageUrl}`
  }

  /**
   * A page inside a PDF somewhere else -- a budget section's place in the book
   * it was transcribed from.
   *
   * `#page=` is a PDF Open Parameter, honoured by Chrome, Firefox, Safari and
   * Acrobat and ignored by anything that does not understand it, which lands
   * the reader on page one rather than nowhere. Not a route here, and it is in
   * this class for the same reason `cityPage` is: it is a URL, and URLs are
   * spelled in one place.
   */
  static pdfPage(url: string, page: number): string {
    return `${url}#page=${page}`
  }

  /**
   * The City Clerk's page of polling locations, the one place the city states
   * where each ward and precinct votes. Linked rather than copied: the Clerk
   * asked that this site not publish a polling place of its own, since a copy
   * that drifts from hers sends a voter to the wrong door.
   */
  static pollingLocations(): string {
    return `${CITY}/government/elections/polling-locations/`
  }

  /**
   * One record on the city's permit portal, which is OpenGov rather than
   * haverhillma.gov -- the application behind an agenda item, with the files
   * the packet does not reproduce. Not a route here, and in this class for the
   * same reason `cityPage` is.
   *
   * The id is OpenGov's own and is not derivable from the record number the
   * agenda prints; `$lib/permits.ts` holds the hand-copied map between them and
   * says why it has to be one.
   */
  static permitRecord(id: number): string {
    return `https://haverhillma.portal.opengov.com/records/${id}`
  }

  /**
   * A place on a map. Also not a route here, and for the same reason as
   * `cityPage`: a document page links out to where its meeting is held, and
   * the spelling of that URL belongs with the rest of them.
   *
   * The `api=1` form is Google's documented, stable one -- the URLs a browser
   * ends up on after searching are not.
   */
  static map(query: string): string {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
  }

  /**
   * OpenStreetMap's own embeddable widget for one point -- an address named
   * inside an agenda item, rather than the meeting's own location, which
   * `map` above already links out to. The widget takes a bounding box, not an
   * address, so the caller hands it coordinates rather than a query string;
   * `AddressMap.svelte` is where those get looked up once, by hand, and pinned
   * beside the transcription.
   *
   * The box is a fixed ~0.2 km on a side around the point -- tight enough to
   * read as one building or block, the scale an agenda item is usually about,
   * without a caller having to pick a zoom.
   */
  static osmEmbed(lat: number, lon: number): string {
    const delta = 0.0018
    // Floating-point subtraction on typical geocoded coordinates (7ish decimal
    // places) can spill into a trailing .99999... digit; rounding to the same
    // precision keeps the URL as clean as the inputs.
    const round = (n: number) => Math.round(n * 1e7) / 1e7
    const bbox = [
      round(lon - delta),
      round(lat - delta),
      round(lon + delta),
      round(lat + delta),
    ].join(",")
    return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lon}`
  }

  /** The same point on OpenStreetMap's own site, full-size, for `osmEmbed`'s "larger map" link. */
  static osmView(lat: number, lon: number): string {
    return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=18/${lat}/${lon}`
  }

  /**
   * One raster tile of OpenStreetMap's standard map, for the street map under
   * `ShapeMap`'s shapes. Fetched by the reader's browser, never the build.
   */
  static osmTile(z: number, x: number, y: number): string {
    return `https://tile.openstreetmap.org/${z}/${x}/${y}.png`
  }

  /** OpenStreetMap's copyright page, which its tiles' licence requires a map to link. */
  static osmCopyright(): string {
    return "https://www.openstreetmap.org/copyright"
  }
}

/** Origin of the City of Haverhill's site, where every source document lives. */
const CITY = "https://www.haverhillma.gov"

/** This site's own canonical origin -- the custom domain in `static/CNAME`. */
const SITE = "https://haverhill.alchemicalartisans.com"

/** The city's timezone lives in `calendar.ts`; re-exported here for `ctz`. */
export { TIMEZONE }
