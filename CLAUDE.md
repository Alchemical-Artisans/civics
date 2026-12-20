# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A SvelteKit site that republishes the City of Haverhill's public meeting
documents — agendas and minutes — as a browsable month calendar at
<https://haverhill.alchemicalartisans.com>. Scraping happens ahead of time on a
developer's machine and the results are committed, so the build is offline and
the reader's browser never talks to the city's servers.

It also republishes the city's budget and audit reports, where the current
budget book is readable a section at a time rather than as one PDF running to
hundreds of pages.

A third section, `/issues/drought`, covers Haverhill's drought emergency -- an
authored article rather than a transcription, and the one part of the site
whose figures are not scraped off a document listing: the rainfall behind its
chart is a weather station's own record (`scripts/update-weather.mjs`), the
reservoir chart is the Water Department's own levels sheet
(`scripts/update-reservoir-levels.mjs`), the rest is read by hand off the city's pages and the Council's own video, each
figure cited where it is used. See
[docs/drought-pages.md](docs/drought-pages.md).

**An issue page cannot be refreshed by a scrape, so it is told when it falls
behind.** Each issue directory carries a `watch.json` -- the search, written
with the page: a `brief` of the subject, `terms` to match, Google News `news`
queries, `web` queries and `facebook` pages for Claude Code, and `since`, the
day the page was last brought current -- and a `leads.json` of what that search
has found, each with a `status` of `new`, `incorporated`, `irrelevant` or
`cited` (the page's own source already links it, set by the run). The
`issues` step of `metadata:update` (`scripts/update-issues.mjs`, logic in
`scripts/lib/issue-watch.mjs`) searches the written meeting pages, the
document titles in `meetings.json`, the city's news releases, Google News and,
through `claude -p` with web search only, the open web and Facebook; it runs
before the links check so every lead still `new` is in the attention report.
Nothing is removed from `leads.json`, so a decision outlives the run.
`npm run issues:mark -- <id>` answers one. A new issue page should get a
`watch.json` when it is written.

**The same step watches what a guide already cites.** Every outside address
in the issue directory's source is fetched and hashed into `sources.json`
(`scripts/lib/source-hashes.mjs`): an MD5 of a PDF or other file whole, of a
web page's readable text only -- its largest `<article>`, else `<main>`, else
`<body>`, with menus, footers, share bars and "Trending" rails stripped by
class name, since a fifth of the cited pages have no semantic element and
hashing their bytes would report every news site changed every run. A new
hash must hold for two runs before it is `changed`, because several sites
serve slightly different copies from one fetch to the next; each version's
text is kept in `.cache/issue-sources/` so the report counts the sentences
that changed and `/attention/source/<id>` draws all of them -- in the same
`Diff` box an amended ordinance is drawn in, a sentence to a line, from
`fromTexts` in `redline.ts`. Changing what `readableText` keeps means raising
`READER`, which re-baselines every page not already reported instead of
reporting each one the new rule reads differently. A 404 is `gone`; a 403 or timeout is `unreachable`, listed in
the report file but not counted on the console. `issues:mark -- <id>`
accepts the new version as the baseline, `--ignore` stops watching one, and
`--no-sources` skips the step.

`/water` was the placeholder this grew out of, a hand-kept
`src/lib/water.ts` of city figures with a conservation calculator and a
production chart over fabricated data; it was deleted on 2026-11-07, since
leaving two pages about one drought meant publishing the superseded one.

**The point is not a faithful copy of the book in web form.** It is to
rearrange what the city publishes so a reader can see what the government is
doing, so the structure here is deliberately not the book's: sections are
grouped into pages the book has no equivalent of, named things the book never
calls them, and reached from charts rather than from a contents. The words on a
page are still the city's, exactly as printed -- the text is quotation, the
arrangement is editorial. There is no page listing the fiscal years: the list is the
"Budgets" group of the **Projects** menu in the bar at the top of every page.

`docs/` is the authoritative reference and is unusually complete. Start at
[docs/README.md](docs/README.md), which maps the rest:
`scraping.md`, `dates.md`, `data-format.md`, `document-pages.md`,
`budget-pages.md`, `calendar-page.md`, `operations.md`, `deployment.md`, `analytics.md`.

## Commands

```sh
npm run dev                 # vite dev server
npm run build               # prerender the whole site into build/
npm run check               # svelte-check against tsconfig
npm run lint                # prettier --check . && eslint .
npm run format              # prettier --write .

npm run glossary:check      # every defined term is defined where first used
npm run test                # unit (once) then e2e
npm run test:unit           # vitest, watch mode
npm run test:e2e            # playwright; builds and previews on :4173 first

npm run metadata:update     # refresh everything, then write up the new sittings
npm run calendar:update     # scrape only documents new since the last run
npm run calendar:rebuild    # re-scrape everything (only when scrape/date logic changed)
npm run budget:update       # re-scrape the budget and audit listing (always full)
npm run notices:update      # the agendas the city hangs off its meeting notices
npm run recordings:update   # HC Media's video of a sitting, matched to it
npm run continuances:update # ask whether a permit hearing still to come has been continued
npm run issues:update      # run each issue page's saved search; --no-web skips Claude Code
npm run issues:mark -- <id> # a lead is in the page now (--irrelevant), or a changed source is accepted (--ignore)
npm run precincts:update    # ward and precinct shapes and districts, from MassGIS
npm run reservoirs:update   # the Water Department's reservoir levels sheet, for /issues/drought
npm run transcribe -- <id>  # hand a sitting to Claude Code to write its page
npm run drought:snapshot    # record a version of /issues/drought for its page history
npm run alpr:snapshot       # ... and of /issues/ALPR
npm run story               # 1080x1920 Instagram story card for the next Council sitting, in .cache/stories/
npm run storybook           # storybook on :6006
```

Vitest runs three projects — `client` (browser, `*.svelte.{test,spec}.ts`),
`server` (node, other `*.spec.ts` plus `scripts/**/*.spec.mjs`), and
`storybook`. To narrow a run:

```sh
npm run test:unit -- --run --project=server src/lib/calendar.spec.ts
npm run test:unit -- --run --project=server -t "name of the test"
npx playwright test src/routes/calendar/page.svelte.e2e.ts
```

`test.expect.requireAssertions` is on, so a test with no assertion fails.

## Architecture

Two halves joined by one committed data file and nothing else.

**Most of the city's record is not in the listing.** It reaches back only to
2025; beneath it sit an Agenda Archive and a Minutes Archive holding ~1,620 more
documents to April 2012, linked from a sentence on the listing page. Neither is
a document listing -- both are one run of links separated by headings in bare
text, so `scripts/lib/archives.mjs` files a link under the heading above it and
then checks that against what the link's own title and filename say, the link
winning where they differ: 268 Board of Assessors minutes sit under a Council
heading, the `boa-mtg-min-*` series the listing files under that board. Links
with no readable date are skipped and counted rather than guessed at.

**Not every board's documents are in the listing either.** The Planning Board and the
Zoning Board of Appeals keep their agendas and minutes on their own pages as
plain CDN links -- 163 back to November 2017 and 174 back to February 2018 --
and the listing holds one of the first and none of the second, so without
`scripts/update-board-pages.mjs` (`npm run boards:update`) the calendar showed
two monthly boards as having met once and never. There are no media pages
there, so the date comes from the link's own label (or its `title` attribute
where the Zoning Board left the label blank, or failing that the filename) and
the rest is the ordinary pipeline (`resolveDocument` with `fetchPage: false`,
then `assignIds`). **The board is passed as `category`**, the field the listing
names one in, so `classify` derives it the same way for both -- guessing would
read `boa-` in a Zoning Board filename as the Board of Assessors, a different
body. **Every record carries a `source`** naming the scrape that produced it,
and each scrape replaces only its own: `calendar:update --prune` drops stored
records missing from the listing, which would delete all 337 of these, so it
skips records whose source is not the listing. Both boards' schedules are PDFs
their pages link rather than markup, read with `pdftotext`.

**A board calls a sitting off by dropping the link, not by reissuing the
schedule.** "September 16, 2026 Agenda MEETING CANCELLED" and "Planning Board
Agenda 6.10.26 NO MEETING" are ordinary entries with the note appended and no
PDF behind them -- there is no agenda to publish for a meeting that will not
happen, which is what makes the missing link the signal.
`parseCancelledOnPage` reads those and drops the dates from the expected
sittings, which matters because the Zoning Board's own schedule PDF still lists
16 September: without it the calendar would advertise a sitting called off,
eight days out.

**Scrapers (`scripts/`)** run by hand, never in CI. `lib/haverhill.mjs` replays
the AJAX POST the city's listing page makes to an Umbraco surface controller
(three hardcoded content keys plus an antiforgery token/cookie handshake), parses
the returned HTML table by regex, and resolves each document's date from its own
media page. `lib/documents.mjs` assigns `docId`; `lib/store.mjs` reads/writes
`meetings.json`; `lib/reviews.mjs` overlays `src/lib/data/reviews.json`.

**Data (`src/lib/data/`).** `meetings.json` and `budget.json` are committed and
are the only link between the halves. Hand corrections go in `reviews.json`, keyed by
`<pageUrl slug>::<pdf filename>` — not `docId` — and are re-applied by both
scripts, so they survive a full rebuild. Editing `meetings.json` directly does
not survive `calendar:rebuild`. `schedule.json` and `glossary.json` are the two
files here no scraper writes.

**Site (`src/routes/`).** Fully prerendered — `src/routes/+layout.ts` sets
`prerender = true` for `@sveltejs/adapter-static`, so every `+page.ts` is a
build-time load. `src/lib/meetings.ts` turns `meetings.json` into what the site
shows: it drops undated records, collapses PDFs published under two media pages,
trims to the fields the UI needs, and groups the documents into meetings.

**The city posts a notice before every sitting, and that is the best evidence
there is short of an agenda.** `events.haverhillma.gov` is where Haverhill files
its Open Meeting Law postings -- body, day, hour, often a room -- and it is the
only source most of the city's boards have: the listing and its archives cover
five boards, the notices cover around fifty, including the School Committee and
its subcommittees, the Housing Authority, the Retirement Board, the Library
Trustees, three historic district commissions, the Council's own standing
committees and eleven schools' site councils. `scripts/lib/notices.mjs` reads
one plain `GET` per month from this month to the end of the year -- no session,
no token handshake, but the origin is behind Azure Front Door and answers a
request with no browser `User-Agent` with a **502**, so `USER_AGENT` is not
optional. **Nothing in a notice says whether the body is Haverhill's**: a notice
carries a title, a date, an hour and a category, the category vocabulary is
`Meetings` and `Events`, and the city's own roster of boards names thirteen
bodies while omitting the Board of Assessors, the Board of Health, the Harbor
Commission and half a dozen more that post here. So `BODIES` is a hand-kept list
a person wrote after reading eighteen months of postings, **a title it does not
recognise never reaches the calendar**, and the run writes those to
`.cache/unrecognised-notices.txt` -- inclusion opt-in, the way `CALENDAR_PAGES`
is. It recognises 77% of `Meetings` entries; what it declines is National Grid
hearings, MVPC, MassHire, CREST, election and legal notices. Patterns must name
a body and nothing else (`policy subcommittee` alone caught CREST's as well as
the School Committee's), and bodies are **named apart where they sit apart** --
a sitting is board-and-date, so folding the School Committee's negotiating
subcommittee into "School Committee" would drop one of the two meetings they
hold on the same evening most weeks. Where a board is already in
`meetings.json`, the notice arrives under **that** spelling, which is why the
Board of Health's notices are `Health Department` and the water abatement
board's are `Water Department`. A title saying the sitting is off (`CANCELED-`,
`POSTPONED`) is dropped and recorded in `cancelled`; "Revised" means the notice
was reissued and the sitting stands. **A notice caps the rule.** The Council's
rule names six Tuesdays the Council is not holding inside the range it has
posted, so for a board with any notice the rule resumes only past the last
posted date -- two projected sittings today where there were fourteen.

**A notice can carry the agenda, and usually the city publishes it nowhere
else.** The law requires the notice to list the topics, so the PDF hung off a
notice's detail page is that body's agenda for the day -- "Public Meeting
Notice / Board of Assessors / Anticipated Topics for Discussion", over the
clerk's date stamp. Those are documents, so `scripts/update-notice-documents.mjs`
(`npm run notices:update`) writes them to `meetings.json` under a `source` of
its own, and **60 of the 75 are the only document the site has for that
sitting** -- the Retirement Board's, the Library Trustees', the Harbor
Commission's, the historic commissions', the School Committee's subcommittees'.
The city began attaching them in quantity in June 2026. It is a separate script
from `schedule:update` because the two want different windows off the same
page: sittings are forward-only, but these are documents and the document half
is retrospective, so this sweeps every month back to April 2025. `kind` is
`agenda` for all of them structurally rather than by guessing -- minutes are
approved afterwards and are never attached to the notice of the meeting they
record. The **date is the notice's**, `dateSource: "notice"`, which skips the
title/filename chain entirely: only twelve of these files carry a readable date
and the five that disagree are scans stamped a day or two early, so the filename
is recorded and never treated as a conflict. `classify` is deliberately not used
here -- it splits `category` on commas, which would file "Public Health, Safety
& Works Committee" as "Public Health". A `pageUrl` here is an absolute URL
rather than a path, the events calendar being a different host, so
`Router.cityPage` passes an absolute one through. Fifteen of these agendas are
also in the city's listing under another filename; `withoutSecondCopies` in
`calendar.ts` drops the notice's copy at **build** time, matching board, date
and kind -- doing it in the scrape would leave the wrong answer behind the
moment the listing caught up. A `Meeting` now carries the notice's stated
`time`, so publishing an agenda no longer takes the hour off the page: it used
to arrive only through `scheduled`, which is set on sittings with no documents
at all. **That hour is on the calendar itself now**, and on the front page's
week strip: `statedTime` in `calendar.ts` reads it off `time` or else
`scheduled.time`, each chip leads with it ahead of the board's name -- which
meeting and when being the two things a chip is asked -- and `groupByDate`
orders a day by it, then by board, where a day used to be alphabetical.
Alphabetical was the only order available while a cell said nothing about when a
sitting started, and it puts 7:15 PM above 9:30 AM; `timeOrder` turns the
printed hour into minutes into the day and sorts an hour it cannot read, and no
hour at all, last. The hour reaches the calendar from a notice or a published
schedule and nowhere else, so most past sittings carry none -- the hour somebody
read off a past agenda by eye is `MeetingDetails.time` on that meeting's own
write-up, which the calendar has no access to, and which quotes whatever the
document printed ("10:00AM", "6:00 P.M.") where the notices and both schedules
agree on `7:00 PM`.

**Haverhill Community Television has the video of a sitting, and the city links
it nowhere.** HC Media (`haverhillcommunitytv.org`) records the City Council,
the School Committee and the License Commission and posts each meeting to its
own WordPress site under `/category/government/<body>/`.
`scripts/update-recordings.mjs` (`npm run recordings:update`, a step of
`metadata:update`) reads those listings, one page at a time behind an honest
`civics-calendar/1.0` user-agent -- the reverse of the city's host, which 502s
anything without a browser string; HC Media rate-limits the browser strings.
That pacing is why this step takes about seven minutes, and why it is the one
that draws a progress bar: `fetchRecordings` reports each page read and
`update-recordings.mjs` renders it with `scripts/lib/progress.mjs`, the
`onProgress` division `cacheAll` already makes -- a listing's page count is
printed from its second page on, so the first page of each of the three draws
an empty rail and estimates nothing.
`kind` is a fourth value, `"recording"`, sorted after minutes and drawn as a
violet chip. **A recording is matched to a sitting, never allowed to make
one -- by the scrape.** The day and body are read off a volunteer-typed title --
"March 12, 2026", whose slug says the 13th -- so the scrape keeps a recording
only where `meetings.json` already has that board on that date from an agenda,
minutes or a notice; the rest are written with `orphan: true`, filtered out in
`meetings.ts`, and counted in the run's attention report under "a recording
matched no sitting" for a person to place, `settled` off, or promote by hand:
`"orphan": false` in `reviews.json` (`applyReviews` overlays any field, this
one included) says a person has decided the title's day and body are right even
with nothing else on the calendar for it, and that is what makes the meeting a
bare recording with no other document. Of ~560 recordings about 325 match; the
gap is mostly the School Committee before mid-2026, which the city documented
nowhere; on 2026-09-11 every recording orphaned at the time (236) was promoted
this way, at the site owner's direction rather than a scrape decision.
`RECORDING_BODIES` in `scripts/lib/recordings.mjs`
is the hand-kept title-to-board list, `BODIES`'s counterpart: HC Media titles a
council committee "City Council Planning & Development Meeting" where the city's
notice says "Planning and Development Committee", and a council-committee
pattern is tried before the council's own. `pageUrl` is the `/video/` URL and
`fileUrl` is null, so a recording links straight to HC Media and gets no
transcription page. `Video Recordings` is one entry in the calendar's Sources,
last, after the city's own pages.

**A live stream is not a recording, and stops being useful the moment the
sitting ends.** Channel 8 carries the sitting live -- what an agenda means by
"will be broadcast over HCTV and WHAV" without printing an address -- and for a
sitting that has not happened yet that link is the whole record. Once it has,
the same URL points at whatever channel 8 is airing that day rather than at
anything about the meeting, and the actual video, if HC Media posts one, arrives
on its own through `update-recordings.mjs` above. **Neither half of that is a
judgement anybody makes**, so neither is written down: `liveStream` in
`calendar.ts` derives the link from the board and the date, and
`meetings/+layout.svelte` shows it beside "Remote Access" for the three boards
`BROADCAST_BOARDS` names -- the City Council, the School Committee and the
License Commission, HC Media's own three `/category/government/` listings -- on
any sitting today or later. It was `MeetingDetails.remote.stream`, typed into a
write-up by hand and taken back out by a script (`prune-live-streams.mjs`, and
`scripts/lib/streams.mjs`'s text surgery, both gone) once the date had passed:
two manual steps per sitting for a fact that follows from the board's name. The
derived version also reaches sittings a write-up would not -- a Tuesday the
Council's rule expects, where a link to the broadcast is all the site has to
offer. The date it compares against is the build's, from
`meetings/+layout.server.ts` so both renders agree on it, and the reader's own
after mount: the same `inTheBrowser` bargain the calendar grid and
`BudgetTimeline` make, which is what takes the link off a page prerendered
before the sitting and read after it.

**The School Committee keeps its record on its own site, and nothing else in the
pipeline touches that body.** The listing and its archives cover five boards and
the committee is not one; the events-calendar notices carry a School Committee
agenda only from mid-2026 and never the packet; HC Media has the video alone.
What the committee actually takes in -- the clerk's posting, the agenda, the
"portfolio" packet, presentations, warrants, minutes -- it publishes on the
Haverhill Public Schools site,
`haverhill-ps.org/meeting-schedule-and-agenda-packet`, a different host on a
different CMS. `scripts/update-hps-documents.mjs` (`npm run hps:update`, a step
of `metadata:update`) reads it, on the same terms as the board pages and the
notice agendas: a `source` of its own, replacing only its own records. The page
is dated sections, one per sitting back to 2023, each heading a meeting date over
that sitting's document list in one of two markup shapes. **The heading is the
date** -- records are built directly, `dateSource: "schedule-page"`, the chain
not walked, the same as a notice's date; a heading naming no single day (prose, a
bare year, a week range) is skipped and counted, and a plain spillover block
("Due to the volume of materials...") carries the date above it forward. **The
board is `School Committee`, stated not guessed.** **`kind` is from the label** --
the clerk's posting and the agenda are `agenda`, the packet and the loose
presentations and warrants `other` -- and among a sitting's several agenda copies
(the clerk's posting, "Final for Posting", "Updated" reissues) **one is kept**, a
"Final for Posting" copy or else the most recently posted, the rest dropped and
counted. Where the committee also has a notice agenda for the day,
`withoutSecondCopies` drops the notice's copy at build. In the Sources list the
page sits after the city's `haverhillma.gov` pages and before Video Recordings:
the city's record of a body haverhillma.gov omits, so part of it, but a step
removed.

**A permit's record is in the city's other system, and a hearing is called off
there.** Haverhill runs permitting on OpenGov's ViewPoint Cloud portal
(`haverhillma.portal.opengov.com`), which holds far more of a special permit
than the Council's packet does -- `CCSP-26-7` carries 25 files against the
packet's 7, among them an opposition letter, an abutters list and every
revision filed. None of it can be scraped and almost none of it can be linked.
Every read of the data service behind that portal needs an `x-turnstile-proof`
header minted by passing a Cloudflare challenge, and an unproven request gets
`403 {"errors":["forbidden"]}`; the files themselves are Azure blob URLs whose
read signature is re-minted per page load and lasts an hour, so no file link
could be committed even with the proof. The one stable public address is
`/records/<id>`, and `src/lib/permits.ts` is a hand-kept map from the number a
document prints (`CCSP-26-7`) to that id, `PermitRecord.svelte` the component
that links one where the map has it and leaves the printed number alone where
it does not -- which is what stops an un-looked-up number being linked
somewhere wrong.

**What the portal is really needed for is a continuance.** The city publishes
an agenda, the hearing on it is continued, and the Council does not reissue
the agenda -- 23 of its 1,362 records back to 2020 are amended agendas, three
or four a year, against hearings continued far more often than that. So the
published agenda goes on saying a hearing will be heard, the continuance is
filed on the permit's record and nowhere else, and a reader who came for it
finds nothing happening. `scripts/update-continuances.mjs`
(`npm run continuances:update`, the last step of `metadata:update`) is
everything about that except the looking: it finds the permits on sittings
still to come and lists them in the dev-only `/attention` page's "Permits"
section, where a person opens each record and answers -- still stands
(asked again tomorrow), or continued to a date, with the document uploaded --
and the next run hands each recorded continuance to Claude Code. It used to
prompt in the terminal; a slip there was lost. Answers other than a record
id live in `src/lib/data/permit-answers.json` (`scripts/lib/permit-checks.mjs`).
**A permit the agenda names before the portal shows its record** takes the
property's `/locations/<id>` page instead, which is noted and leaves the
permit listed, unresolved, until its record URL is pasted. **The pages are its index** -- a permit is on a
sitting in so far as a transcriber wrote `<PermitRecord>` into that sitting's
item page, or the page prints a number of that shape (`PERMIT_NUMBER`) left
unwrapped, which the run asks about all the same and reports for wrapping:
Pentucket North's `PDD-26-1` was carried forward unwrapped onto 1 December and
its continuance went unasked about. A permit with no id in `permits.json` is
asked for its portal URL on the same page, and the id written there -- and it asks once per permit about the soonest sitting only, a
permit continued twice otherwise being three identical questions. It runs
after transcribing because it reads the pages transcribing has just written,
and inside `metadata:update` rather than alone because the answer is wanted
repeatedly: the sooner a reader learns a hearing has moved the better. The
date a person types is passed to Claude Code as what they typed and never as
fact, because the asymmetry is one-sided -- a reader wrongly told a hearing
stands has made a wasted trip, where one wrongly told it is continued stays
home and misses it -- so the document is read and must agree before anything
is written. `--no-continuances` skips it, `--list` prints the links and stops,
and `--as-of=YYYY-MM-DD` is what makes the run checkable at all, most of the
year having no permit on a sitting still to come.

**A continuance is also when a permit becomes a project.** §6 of
`transcribe-meeting.md` asks of every item whether it advances something
running across more than one sitting, but a special permit at its first
hearing may equally be heard and decided that evening, so the question is put
at the one moment there is nothing to answer it with. The continuance is the
first evidence, which is why `prompts/record-continuance.md` is what registers
the project -- `kind: "initiative"`, the same as any other matter that spans
sittings and is not an election. The 27 Marshland Street permit is the worked
example and was registered by hand after the fact: all three of its pages were
written before that rule existed, which is why `transcribe-meeting.md` cited
it as its own example of a continued hearing while the permit itself broke
that section's last bullet.

**No board's meeting schedule is a document.** Both are ordinary HTML on a page,
which is why the calendar could not see either while it read only the listing --
the scraper already fetched one of those very pages for its antiforgery token
and threw the rest away. The two differ in kind, and `schedule.json` keeps them
apart as `rules` and `calendars`. **Two boards print their dates**: the License
Commission's page carries a table headed `CALENDAR OF MEETINGS FOR 2026` with
all twelve in it, two columns, January beside July; the Conservation
Commission's meeting-schedule page carries eighteen, every three weeks on a
Thursday, in the _middle column_ of a table whose other two are the filing
deadline and the date a postponed meeting moves to -- taking the whole table
would treble that board's calendar, but a sitting keeps its row's other columns
as `related`, labelled by the board's own headers, and its meeting page states
them -- with the hour, 7:15 PM, in the paragraph above it. The Planning Board's are not on its page at all but inside a
PDF it links, one per year, as labelled blocks -- only the `Meeting Date` line
is read, since that board's own escrow and cut-off lines are full of slips
("December 17 , 2026" against a January 2026 meeting, "2/18/226", "7/1//26"),
and a block saying "NO MEETING VETERANS DAY!" drops the date rather than
advertising a sitting already called off, recording it in `cancelled` so the
exclusion is auditable. Nothing is interpreted and nothing can be misread; this
is by far the better evidence, every past date carrying documents, and the
sittings in the data that are not on them are special meetings and
postponements. **The City Council prints a rule** above the document table:
every Tuesday at 7:00 PM, with exceptions for June, the summer, and the return
to weekly meetings in September -- which has to be read into dates.
`scripts/update-schedule.mjs` (`npm run schedule:update`, and a step of
`metadata:update`) scrapes all of them; `src/lib/schedule.ts` turns them into
dates; `withScheduled()` in `calendar.ts` adds a `Meeting` with `documents: []` for
each one no document covers, on the same board-and-date identity, so a date the
city has since published an agenda for is an ordinary meeting. This is what
shows a sitting **before** an agenda exists -- the only part of the site's data
that is not retrospective. A `ScheduledSitting` carries its evidence as a
discriminated `source`, `notice`, `calendar` or `rule`, and the meeting page
shows the three differently: the city has posted a notice calling _this_
sitting, a board that prints its dates has stated it in advance, a rule states a
pattern the day falls under. Where two name the same day the notice wins, being
the later and more specific word, and the page quotes its own title. An hour the
source states pins the "add to calendar" event; the Commission prints only
dates, so those are all-day rather than given an invented time. To add another board that prints its dates, add it
to `CALENDAR_PAGES` in `scripts/lib/schedule.mjs` -- URL, a `heading` pattern
capturing the year, and a `column` where the table holds more than sittings;
naming a column that is not there yields nothing rather than a guess. One that
prints a rule needs its wording read by hand in `schedule.ts`, never guessed at.
Only the rule's dates are capped at year end, being a projection; a published
date stands however far ahead it is, which is why the Conservation Commission's
last row puts 7 January 2027 on the calendar.

**Two clauses do not mean quite what they say, and the Council's published 2025
schedule settles both.** "The second Tuesday after Labor Day" counts the Labor
Day week's own Tuesday as the first -- Labor Day 2025 was 1 September, giving 9
September, and that sheet is headed "Amended - removal of 9/9/25 due to
municipal preliminary election", which only makes sense if 9 September had been
scheduled. And the summer's every-other-week run stops at the end of August, not
at the day weekly resumes: read literally it would add a sitting on 2 September
2025 and 8 September 2026, and the adopted schedule has neither -- the third
clause governs September and says the month's meetings _start_ with the second
Tuesday after Labor Day, so nothing precedes them.

**Forward only, and the entries are called expected, not scheduled.** The rule
is not the schedule the Council adopts: against the Council's own published 2025
schedule it yields 45 sittings to that schedule's 35 (it says "every Tuesday",
but the Council skips roughly one a month), and it wrongly drops 10 June 2025,
which the Council held. The printed calendars need none of this defence and
get the forward-only treatment for consistency. So sittings are projected from the build date to the end
of that year and never backwards -- for a day already past the documents are the
better authority, and a rule-Tuesday with nothing on it is far more likely to be
a Tuesday the Council never sat. Ahead of today there are no documents at all,
and a projection understood as one beats an empty calendar. Reading prose into
dates is a judgement, so `RULE_AS_READ` pins the exact wording it was made about
and `schedule.spec.ts` fails when the scrape drifts from it -- a reworded rule
stops the build rather than quietly putting meetings on the calendar the Council
never meant to hold. An expected sitting is a dashed outline with no `A`/`M`
letters and its own filter; the meeting page quotes the rule in full where the
agenda would be, and the hour it states lets a reader add the sitting to their
own calendar. See
[docs/calendar-page.md](docs/calendar-page.md#sittings-the-city-has-said-it-will-hold).

**A sitting another meeting announces can be written onto the calendar by
hand.** A Council agenda often announces a committee's sitting a week or more
before the committee's notice is posted. The transcriber links the words to
that sitting and, where the calendar lacks it, writes a placeholder page whose
`announced.ts` exports an `Announcement` (`calendar.ts`); `meetings.ts` globs
those and hands them to `withScheduled` after the notices and ahead of the
printed calendars and the rule, as a fourth `SittingSource`, `announcement`.
Unlike a notice it is not dropped once its day passes, since the placeholder is
a static route and the layout 404s a route whose sitting is gone. The directory
must be the id the board and date resolve to, or the build fails.

**The calendar opens on the month we are in, and every "today" is a date in
Haverhill.** `easternDate()` in `calendar.ts` is the only way one is computed:
`new Date().toISOString()` names tomorrow from eight in the evening here, which
rings the wrong cell and jumps a month at dinnertime on the last day of one.
`TIMEZONE` beside it is the site's one copy of `America/New_York`; `ics.ts` and
`router.ts` take it from there. Stored dates stay UTC-parsed `YYYY-MM-DD`
strings -- that is what stops one sliding a day; the zone only decides which day
_now_ is. The default month used to be the newest month covered, which the
forward projection turned into December; `calendar()` returns the build's date
as `today`, and the component's `inTheBrowser` -- unset in both the server
render and the client's first -- fills in on mount as an ordinary reactive
change rather than a mismatch, the same bargain `BudgetTimeline` makes.

**The calendar is one page per month, `/calendar/<year>/<month>`, not one page
holding the whole record.** It used to be: every month client-side, filtered
and paged through with `chosen` state, Prev/Next reshuffling the same page's
~2,200-document dataset. That dataset had already been flagged as the number
to watch, and splitting it once it grew further turned out to cost nothing extra
-- `calendarMonth()` in `meetings.ts` already had to build the whole `calendar()`
to slice one month out of it. **There is no bare `/calendar`**, the same way
there is no bare `/budget`: `Router.calendar()` resolves to
`Router.calendarMonth()` for whichever month is current. The route's own load
is `+page.server.ts` rather than `+page.ts` -- a universal load ships to the
browser so client-side Prev/Next could re-run it, which would mean bundling
the whole dataset into client JS just to filter it down to one month again; a
server load runs only at build time, and SvelteKit serves this page's own tiny
prerendered `__data.json` for client-side navigation instead. A meeting's own
"back to the calendar" link goes to `Router.calendarMonth(monthKey(meeting.date))`,
its own month, not whichever one happens to be current. See
[docs/calendar-page.md](docs/calendar-page.md#payload).

**The calendar names every page it is read off, and heads itself with none.**
The page opened with a `text-3xl` "Haverhill Meeting Calendar" over a sentence
explaining that an entry is a meeting and naming the city's listing as the
source -- the largest thing on the page and the least informative, since the
bar already marks "Calendar" as the section, the tab says the same words, and
the grid heads itself with the month. The heading is `sr-only` now, so the page
still has one; the sentence is gone. The footer's four paragraphs of counts are
gone with it -- documents indexed, records with no date, duplicates collapsed,
dates the scraper flagged, documents the city has taken down, sittings
projected: all still true, none of it what a reader came for, and together a
wall of small type around the one thing at the foot of the page worth reading.
`scripts/` counts every one of them on every run and `printAttention` says so to
whoever can act on it, which is where that disclosure belongs; `Calendar` in
`meetings.ts` no longer carries any of them. What is left is
`Sources`: the eleven pages the calendar actually comes from, in two groups --
documents (the agendas-and-minutes listing, its Agenda Archive and Minutes
Archive, the Planning Board's and the Zoning Board of Appeals' own pages) and
meeting schedules (the city's events calendar, then the four boards that publish
one, two of them PDFs on the city's CDN). Derived in `src/lib/meetings.ts` from
the distinct `source` on the records and the `source` on each rule and printed
calendar, so a scrape reading a new page lists it without anyone remembering to.
The events calendar is the one entry named for itself rather than for a board:
it is one page for all thirteen boards whose notices it currently accounts for,
where the others are one board's own page each, so it is listed once and first; `PAGE_NAMES` there gives the
city's own name for a page, keyed on the last path segment so a page that moves
keeps its name, with a slug-derived fallback. Documents are ordered by URL,
which puts the listing first with its archives under it and the board pages
after -- ordering by document count reads the other way round, the archives
together holding more of the record than the listing they hang off. Under the
links, one line: **Last updated**, the day the scrape ran, resolved with
`easternDate` off the scraper's own timestamp rather than `toISOString` -- how
old the page is, which is not a caveat about the data but the thing a reader of
a prerendered calendar of public meetings has every reason to ask.

**A calendar entry is a meeting, not a document.** The city publishes an agenda
and its minutes separately; they are two documents about one sitting, matched on
board and date, which is all the listing gives to match on. An entry opens
`/calendar/meetings/<board-slug>-<date>`, which lists that sitting's documents —
each linking to a write-up here when one exists and to the city's PDF when not.
That route and a project's `precincts/[precinct]` (below) are the only ones
with a parameter, and both prerender because their `+page.ts` exports
`entries()`; everything else, hand-written pages included, is a static route.

**Write-ups are hand-written, one static route each**, at
`src/routes/calendar/meetings/<meeting id>/+page.svelte`, with an agenda item
optionally getting `<meeting id>/<item-slug>/+page.svelte` beneath it. There is
no registry: SvelteKit prefers the static directory over `[meeting]`, so adding
the directory is the whole act of writing a meeting up. `src/lib/meetings.ts`
globs the same directories only to keep `[meeting]` from prerendering an id a
written page already covers, and `meetings/+layout.ts` derives the id from the
URL segment after `meetings` and looks the sitting up in `meetings.json`. A data
refresh cannot contradict any of it.

`docs/document-pages.md` calls these document pages; they are meeting pages now,
and an agenda's transcription is what a meeting page shows.

**Writing one is the one job here that cannot be scripted**, because two thirds
of what the city publishes is scanned paper with no text layer -- the document
has to be read by eye. `npm run transcribe -- <meeting id | date | board>`
scripts everything around that: it works out the meeting id, fetches the PDF,
decides whether `pdftotext` got anything, renders the pages when it did not, and
hands Claude Code a prompt with the rules and the file paths in it. The prompt
itself is `scripts/prompts/transcribe-meeting.md` and is the thing to edit when
a transcription comes out wrong -- a correction made there is one every future
run gets. `--prompt-only` writes it and launches nothing. **`metadata:update`
ends by running it over every sitting the run added** -- a board-and-date the
calendar did not have, with a document to read and no page written -- so a
refresh and the writing up are one command; a sitting whose only record is a
recording is skipped, having nothing to read, and `--no-transcribe` skips the
lot. It goes last, after the attention report, being the one part of a run that
waits for a person.

**A project follows one undertaking across every sitting that touched it.**
The calendar is shaped the way the city publishes -- a sitting, its agenda, the
items on it -- which is the wrong shape for anything taking more than one
evening. `/projects/<slug>` is a hand-written static route, one directory each
(a project whose front page has more than one view puts them under a
`(tabs)` route group with a shared layout, as `spending` does -- separate
pages linked from a plain `<nav>`, never panels a script switches),
and `src/lib/projects.ts` is the registry of each project's timeline: the agenda
items that bear on it (meeting id plus item directory, the two segments of the
item's URL) and the dates their documents set. Declared once, there, because the
project page lists them in order and `meetings/+layout.svelte` has to find an
item's project to link back to it -- the layout's load reads the item's
directory name off the URL as `itemSlug`. The link back carries the item's own
entry id as the fragment, and `:target` rings that entry on the project page:
no script, and no query string, which a prerendered page cannot read. **Entries
whose last day has gone are folded away**, in a `<details>` above the rest
reading "7 earlier steps" and nothing more -- no dates, since the entries
carry their own and a range over them said what the first of them already did.
The page has to carry what happened, but a reader comes for what is still
ahead. `splitAtToday` in `projects.ts` does the split (a run of days like early
voting is ahead until its `through`, and a sitting today is not yet past); the
date is the build's from `(tabs)/+layout.server.ts` and the reader's own after
mount, the `inTheBrowser` bargain again. **A `<details>` cannot animate** -- the
browser hides its content the moment `open` goes, leaving nothing to slide away
-- so once live the layout owns `open` (`expanded`, plus `closing` while the
content leaves) and the entries sit in an `{#if}` playing Svelte's `slide`; the
served HTML carries them inside the closed `<details>`, which is all a reader
with no script needs to open it, and a reader who asks for reduced motion gets a
duration of 0. Open, the steps are one tinted, bordered panel under the summary,
so it is plain which entries the arrow controls and where they stop; the panel
is not wrapped round the summary too, which put a border and padding round the
line the moment it was clicked and made it jump. The fold
opens itself, and scrolls to the entry once it has slid into place, when the
address names an entry inside it, since the fragment above points at past
entries more often than not. The agenda itself links such an item to the project rather than to its write-up:
a meeting page writes `agendaHref(meeting, item)` for an item's line, which
opens the project on that item's entry when the item is on one and the item's
own page otherwise; the write-up stays reachable from the timeline. There is
no `/projects` index: the bar's **Projects** menu is the list, a group per
`kind` -- "Elections" and "Initiatives" from `PROJECTS`, and "Budgets" from
`budget.json`'s fiscal years, which had a Budget menu of their own in the bar until budgets were
treated as one more kind of project (without moving their routes: books stay
at `/budget/<year>`, and reading one marks Projects as the current section).
Each group shows only its most recent entry -- the newest written book for
budgets -- and a "Show archived" button in the menu reveals the rest; the
hiding is done on mount, so with no script every entry stays listed. With no
page to go to, the word Projects is itself the button that opens the menu.

**The 2026 State Election** is the first, `src/routes/projects/2026-state-election/`.
Its `election.ts` holds the warrant's polling places, offices and ten questions
as data -- the warrant's item page renders them from there, so a precinct page
and the transcription cannot disagree -- plus the coordinates of each polling
place (looked up once against Nominatim, as `AddressMap` does) and which
precincts each warrant row serves. **Precinct shapes are MassGIS's**, "Wards
and Precincts 2022" and its sub-precincts, written to `src/lib/data/precincts.json`
by `npm run precincts:update` (not a step of `metadata:update`: the lines move
once a decade). That script also works out each precinct's districts by area
overlap against the 2021 redistricting polygons -- the `…2021`/`Congress118`
services, **not** `Massachusetts_House_Districts` and siblings, which are the
pre-2022 districts -- and stops if any precinct is less than 98% inside one
district. Wards are the union of their precincts. The front page is the map, and
`polling-places` beside it is the warrant's table, the timeline in the shared
layout beside both. `precincts/[precinct]` is one
page per precinct: the ward outlined, the precinct shaded, an `A` half in its
own colour whose ballot is a tab of its own where its districts differ. Each statewide question links to its own entry in the Secretary of the
Commonwealth's online voter guide (`voterGuideUrl`; the guide numbers them from 10) rather than being quoted -- it has the full text and the arguments, which
the warrant does not -- and only the city's own Question 10 (`local: true`),
which no state publication covers, has a page here, `questions/[question]`,
quoted from the warrant. `electionEvent` is the "add to calendar" event: the
polls' hours, and on a precinct page that precinct's building as the location,
left off where its halves vote in two.
**The warrant names only the Third Essex House district**, while MassGIS puts
ten precincts and halves in the Fifteenth Essex; `ballotFor` lists that race
marked "not on the warrant" rather than dropping it, and `election.spec.ts`
pins the list. 3-2A is a MassGIS sub-precinct with no warrant row, and its page
says so rather than guessing a room.

**Projects, not mechanics, are where the site is heading.** As agendas arrive,
each item that starts or advances an undertaking is a step on a project's
timeline, and a meeting page is meant to read as which projects the sitting
moves forward -- `transcribe-meeting.md` asks this of every item. **The
Infrastructure Risk Assessment** (`src/routes/projects/infrastructure-risk-assessment/`,
`kind: "initiative"`) is the plain case: the Council's motion of 14 July 2026,
quoted, and `ProjectTimeline` -- the timeline and its fold, taken out of the
election's layout so every project draws the same one. It passes `fold={false}`:
two steps are no record to get in the way of what is ahead, and folding the
first left the timeline looking emptier than the project is. Its two steps are the
motion (the force main item it was made on) and the Planning and Development
Committee's sitting of 19 October, whose notice's single item, Doc. 32-k, is a
page of its own so the step has somewhere to land; the sitting's page is one
line, "Determine scope and outcomes of infrastructure risk assessment", opening the project.

**`ShapeMap.svelte` is an SVG drawn at build time over OpenStreetMap's raster
tiles**, not a map library: an area is an SVG `<a>`, a link before
anything hydrates, and `$lib/map.ts` does the Web Mercator arithmetic that lays
shapes onto the tile grid. It draws three things now, not one -- shapes, pins
and runs of street -- which is what lets a meeting page use it where
`AddressMap`'s embed cannot go: a pin that carries a label and a link of its
own, or the stretch of road a parking ordinance names, drawn as the street
runs between the two cross streets it is bounded by. It was `PrecinctMap`
until it drew any of that -- named for its first and then only caller, which
stopped describing it once the water bodies, the address pins and the street
runs arrived; `areas`, `lines` and `markers` are what a caller gives it, and
none of them is a precinct. The street map under it
is greyed only where something of ours covers it; a map of pins alone keeps
its colour, being what the reader came to look at. The reader's browser fetches the tiles, as it already
does for `AddressMap`'s embed. Do not name an SVG class after a Tailwind utility
(`outline` drew a rectangle round every ward).

**`/map` is the city on one `ShapeMap`**, reached from "Map" in the bar: every
ward and precinct from `$lib/wards` (the shapes and colours, moved out of the
election's `election.ts`, which re-exports them), a precinct selecting itself to
name its districts. Its search box is the reader's browser asking
OpenStreetMap's Nominatim directly -- a prerendered site has no server to
geocode with -- on submit only, as Nominatim's usage policy asks, bounded to the
city's box; `precinctAt` says which precinct the result is in, and
`ShapeMap`'s `focus` prop drops the pin at the reader's own zoom, panning only when it would be off screen.

**`/` is the landing page** (`src/routes/+page.svelte`): the site's name, a
slogan, and two cards side by side — the meeting calendar and the project the
city is in the middle of, today the 2026 State Election drawn as its precinct
map (`ElectionCard.svelte`, beside the project's `election.ts`), each precinct a
link to its page. The second card was the budget's until budgets moved into
the Projects menu; `summary.ts` and `headline` in `$lib/budget`, which drew it,
are no longer read by anything. It
forwarded straight to the budget for a while (an index costs a hop), which
stopped making sense once the two halves became separate things a reader arrives
wanting one or the other of; the old meta refresh and its e2e tests are gone.
The header carries a way into each part from every page, so no page
needs its own sideways link. **A card is its half rather than a description of
one**: both carried a paragraph explaining what was behind them, under a
paragraph explaining the site, and all three were the site talking about itself
to a reader who had not been shown anything yet. The calendar card draws the
week the build ran in, a day to a row, today's row ringed and each sitting the
chip the calendar draws it as -- `weekOf` in `calendar.ts` gives the seven days
and `src/routes/+page.ts` trims the record to them, so the page carries seven
days rather than a few thousand meetings. Rows and not a Sunday-to-Saturday
rail, which is how the calendar itself is laid out and was this card's first
shape: a cell in a rail is a seventh of half a page, and "Planning Board"
arrives in one as "P…". The election card is the map and nothing else, no
precinct numbers on it, since at a card's size the downtown labels pile up.
Both cards
are one big link by way of the heading's own `::after` covering the card, which
is what lets the sittings inside one still be links. See
[docs/calendar-page.md](docs/calendar-page.md#the-site-root).

**The two columns are the whole city's budget, not the book's.** Page 78's two
tables are the general fund; the front page draws both entire, state assessments
and overlay included -- the Council never votes those, because the Commonwealth
bills the city and the assessors raise the overlay, but they are spent. What the
book leaves out is water and wastewater, enterprise funds appropriated in their
own Council orders: $14,805,633 and $15,967,043 on the spending side, and on the
other what those departments are billed, $15,040,417 and $16,666,024.

Free cash is left out of the revenue column -- it is last year's surplus, not
this year's income -- and so is the book's line for the enterprise
reimbursement, since that money is inside the water and sewer bills already
charted. So the columns stand $5,151,539 apart: the free cash, and the $1,539 by
which the orders' reimbursement differs from the book's May projection of it.
That gap is why they are columns on one scale rather than two pies -- spending
$316,044,835 against revenue $310,893,296.
`fy2027/council-orders.ts` transcribes the orders from the agenda of 2 June 2026
-- a document the calendar half already carries. None of its four orders are
quoted on `spending` any more: the enterprise orders' own totals are segments
of the spending bar and rows on the Departments tab instead of quoted text,
the general fund's own order -- the explanation for the gap against the
book's total -- is quoted on `revenue`, since it is that figure's revenue
side, and the snow-and-ice transfer is quoted on `reserves`, beside the free
cash policy it answers to. The front page just draws the budget.

**The budget is the same idea one level deeper, and shares nothing with the
calendar.** The bar's Projects menu lists every fiscal year the city publishes — a book
here where one is written, the city's own PDF where it is not, and each year's
audit report beside it, which is the only place those are linked. `/budget`
itself is not a page: it was one, and reaching a book through it cost a hop.
`/budget/<year>` is a budget book's own table of contents -- two unheaded
lists, the year's own account in the book's order and a priced column of
everything the city funds, from the book's run of City Council to Library,
each line carrying what the book recommends spending on it and the list
running largest first -- and
`/budget/<year>/<section>` is one section of it transcribed. None of it is
scraped: the city's page is 22 rows that change twice a year, so the list lives
in `src/lib/data/budget.json`, scraped by `budget:update`. Every route is static and each contents line links to a
section here when the directory exists and into the city's PDF at that page when
it does not, so writing a section up is creating one directory. The page numbers
are what those PDF links are built from; the contents shows titles only. The FY2027 book
has no text layer at all — it is a Canva export flattened to page images — so
its sections were read off rendered pages by hand. See
[docs/budget-pages.md](docs/budget-pages.md).

Notable pieces:

- **`src/lib/SiteHeader.svelte`** is the bar on every page: the mark, the page's
  own name, the projects with their menu -- elections and budgets -- and the
  calendar. The menu is **`src/lib/HeaderMenu.svelte`**, which holds
  everything below about hovering, the caret and the CSS-to-script handover;
  on a phone it hangs a menu off the bar's right edge rather than off its own
  word, so it stays on screen wherever the word sits in the bar. It
  carries no link to a document at all: the budget calendar in the footer does
  that, on every page of a book, hanging each file off the step of the year that
  produced it. On the budget half it
  carries what the page used to head itself with — the name (its only `<h1>`)
  and the fiscal year the book covers, from `src/lib/heading.ts`, which
  reads `page.data`. A section names the book before itself, as a link:
  `Meetinghouse / 2027 Budget / Reserves`, which is `barOf`'s
  `trail` -- a section used to take the bar over, which named the page and lost
  the year it belonged to. Plain links rather than a second `<nav>`, since the
  bar already has one. a budget book is called `2027 Budget`, never "FY2027
  Mayor's Budget". The bar runs the width of the window, because a bar narrower
  than the page under it reads as a mistake. Its Projects menu carries every
  fiscal year -- the list `/budget` used to be, then a Budget menu of its own,
  and the reason no budget page carries a back link any more. Where a menu's
  word navigates, the caret beside it is a separate `<button>`; Projects has no
  page to go to, so its word is the button. The hover itself is
  written both in CSS (so a page that has not hydrated still opens the menu) and
  in the component, which takes over on mount via `:not(.live)` — otherwise
  `:hover` would hold open a menu Escape had just closed. The current section is
  matched on `page.route.id`, never on `page.url.pathname` against a
  `Router`-built href -- with `paths.relative` on, that comparison cannot match
  during prerendering and starts matching after hydration, so the served markup
  and the hydrated markup silently disagree.

- **`src/lib/budget.ts`** reads `budget.json` and holds `sectionSlug` and
  `contents`. `sectionSlug` is `meetingId`'s rule except that apostrophes are
  dropped rather than collapsed — half this book's titles carry one, and
  `mayor-s-budget-message` reads as a typo.
- **`src/lib/BudgetStack.svelte`** is the other chart a book opens with: what
  the city holds and what it owes, as two full-width bars on one scale above the
  table of contents, each divided into its parts. The pies beside them are the
  year; this is the position it sits on, and one scale is what makes $22M of
  reserves read as the eighth of $176M of debt that it is. It shows what the
  city has, not what its policies allow it to have -- the bands are those
  sections' subject, not this page's, and each bar's name is the link to its
  section, which is why neither has a line in the contents below. The reserves total is ours, not the
  book's: free cash is certified out of the fund balance, so `overview.spec.ts`
  pins this year's free cash at $0 and will fail the year adding the three would
  double-count. A segment names and prices itself on hover or focus, as a pie
  wedge does, reporting its share of its own bar; hovering fades only that bar,
  since the two are there to be compared. A part worth $0 draws no segment and
  keeps an `sr-only` line instead. Colour for every chart here comes from
  **`src/lib/chart-colours.ts`**, one validated sequence, restarted per pie and
  per bar.
- **`src/lib/BudgetBands.svelte`** is the reserves page's own chart, and the
  answer to what `BudgetStack` leaves out: each fund as a bullet column -- a
  pale rail the height of the largest ceiling, the band the policy allows drawn
  inside it, and the balance as a narrower bar rising from the foot. It runs
  down the left of that page, which is laid out as the book's front page is:
  charts left and along the top, the reading under them in the only box that
  scrolls. A section is normally a reading column, so `reserves` returns
  `wide: true` and `budget/+layout.svelte` gives it the book page's width. The three sit on one scale
  because they are measured against one thing: every policy is a percentage of
  general fund revenue less debt exclusion and Chapter 70, and each floor and
  ceiling the book prints implies that same $178,261,600 back to within $20,
  which `reserves/reserves.spec.ts` pins. Rows are named by their own dial
  table's first column, printed under the column; the book's cells for it --
  "Actual", "Anticipated", "Actual Balance" are three different words for the
  city's position and the book chose each one -- moved into a tooltip on hover
  or focus, the way a pie wedge names itself, once the columns sat beside the
  page's reading rather than under the window's full width and the cells cost
  more of it than three narrow columns had to give up; the column's accessible
  name still carries all three for a reader who never hovers anything. Free
  cash draws no bar at all this year, which is the page's story; stabilization's
  band has no closing edge, because its policy sets no ceiling.
- **`src/lib/GlossaryTerm.svelte`** links a word in the city's prose to the
  book's definition of it: a plain link to that term's entry on
  `/budget/fy2027/glossary`, nothing more. It briefly carried the definition
  itself, as `aria-describedby` plus a CSS tooltip, which made a screen reader
  recite the definition of "levy" at all twenty-nine of its uses -- worth
  revisiting, but not in that shape. The 62 terms are
  `src/lib/data/glossary.json`, transcribed from pages 232 to 245 (the one file
  in `data/` no scraper writes), rendered by the glossary page and read by
  **`scripts/check-glossary.mjs`**, which `npm run lint` runs: it fails when a
  page uses a defined term without linking it, or names a term the book does not
  define, and `--fix` wraps them. Every use is linked, not just the first, except
  where the match is part of a name ("Water Department").
- **`src/lib/BudgetColumns.svelte`** is what a book opens with: spending and
  revenue as two full-height columns on one scale, each divided into its parts and headed
  with a link to the side of the book it is about -- `spending` and `revenue`,
  which gather that side's sections and so have no contents lines of their own.
  `reserves` is the third bucket, opened from the reserves bar. Columns rather
  than pies because two circles cannot be compared by eye, and whether the two
  sides are the same size is the first thing to know about a budget.
  `spending` reuses the same component for its own left-column bar, one row
  rather than two. The component draws whatever `rows` it gets, so neither
  is a special case of it. Two props neither current chart passes any more:
  `order`, a fixed category sequence for stacking and colouring several
  same-shaped bars alike, for a chart that reads one category across
  several years -- nothing on the site charts more than a single year any
  more -- and `minHeight`, which overrides the height a full-height column
  fixes unconditionally, for a chart sitting above a page of reading rather
  than filling its own column -- "Budget in Brief" was the one page that
  needed it, until its own two charts were cut once the spending bar itself
  started drawing the department table they read from. A category
  page ends with **`src/lib/BookReferences.svelte`**, headed `References`
  (a `heading` prop turns that off, for the one page where the tab above it
  already says so -- see `spending`'s own entry): the
  pages of the book it was built out of, and then the parts it belongs with and
  does not carry, each linking to our page where one exists and to the city's
  PDF where it does not. It was "Elsewhere in the book", which named only the
  second half; `reserves` is the page with a full set, listing the four pages it
  transcribes one heading at a time rather than the single contents number that
  covers them. A segment names
  itself and prints its dollars and share on hover or focus; every segment is
  focusable, which is the only way to reach one worth $250,000 of $316 million,
  and each carries its figures as its accessible name, so nothing is only
  visible to a mouse. **`src/lib/budget-table.ts`** is how it
  gets its figures: a
  transcribed table is data (cells as the strings the book prints), `BudgetTable`
  renders it, and `column()` reads a year out of it for the chart. Page 78 is
  split between `spending/tables.ts` and `revenue/tables.ts`, each beside
  the page that renders it and the chart that reads it. One copy, so
  the chart cannot contradict the table it links to. Same arrangement for the
  reserve dials (`reserves/tables.ts`) and the debt tables (`debt/tables.ts`);
  the dials and the debt-by-purpose list and the three debt policies are
  `unheaded`, meaning the book prints nothing over their columns and neither
  does the page, so their column names are handles for `column()` rather than
  transcription -- the two five- and eleven-year debt tables are not, since
  the book heads those with real years and names. The figures come from the
  book's page-78 tables, not its own revenue pie on page 65, which is $3,458,864
  short of the total it prints.
- **`debt`** (`/budget/<year>/debt`, `debt/tables.ts`) is `reserves` for what
  the city owes rather than what it holds: page 21 to 24, `wide: true`, a
  narrow left column and the reading in the only box that scrolls. It was
  `outstanding-debt` before it had a layout to share with `reserves` -- the
  route matches the one-word names the rest of the bar's sections carry, and
  the front page's own "Debt" bar already used the word. Its three policies
  never share one base the way the three reserve dials share general fund
  revenue -- a percentage of equalized valuation, of general fund revenue, of
  the debt itself -- so there is no dial chart here the way `BudgetBands`
  draws one; the left column instead draws page 21's list as one bar standing
  on end -- `BudgetStack`'s rail-and-segments idea turned vertical, written
  out in the page's own script since `BudgetStack` only lies flat, largest
  segment at the foot and named on hover or focus the way every chart on the
  site is. Page 22's five years of annual payments and page 25's eleven years
  of debt per capita against the state average were two `BudgetLines` charts
  here, cut along with the rest of the site's history and forecasts since
  this page describes 2027's own debt rather than the years either side of
  it -- `ANNUAL_DEBT_PAYMENTS` and `DEBT_PER_CAPITA` went with them, out of
  `tables.ts` and `debt.spec.ts` both, since nothing on the page read them any
  more. What is left of the top row is one card rather than three: the bond
  rating, page 23's "Bond Rating": the rating itself, "AA", and the
  book's own attribution line, both bare facts rather than the two S&P
  quotes the page used to carry in full -- the card opens straight to page
  23 of the city's PDF, so a reader who wants S&P's own words gets them from
  S&P rather than a second copy of them here, and "Bond Rating" drops out of
  the References list below for the same reason a chart-linked section never
  keeps a contents line. The three policies are still three
  collapsed `<details>`, numbered "Policy #1" through "Policy #3" in the same
  voice `reserves`' four use and for the same reason: the book numbers them
  "#1", "#2a", "#2b" once and not at all a second time, so the summary's own
  count is what a reader compares four -- now three -- sections by, and the
  book's own label stays out of the quoted paragraph beneath. `debt.spec.ts`
  pins the three policies' figures and the arithmetic the payments chart
  depends on, the way `reserves.spec.ts` does for the dials.
- **`spending`** is `wide: true` too, for its left-column chart rather than a
  policy to keep or fail -- there is no accordion here the way `reserves` and
  `debt` each open with one. The reading itself is six routes now, not
  five tabs a script switched: Goals & Recommendations, Departments,
  Capital Planning, Requests, Challenges, References, the
  book's own topics (Departments and References excepted -- both are ours)
  kept apart on
  screen, each its own directory under a `(tabs)` route group so a reader
  can link or bookmark straight into "Challenges" the way every other
  write-up on the site is linked -- the reason for the change, and the reason
  it is a group rather than plain directories: `spending/(tabs)/+layout.ts`
  and `+layout.svelte` carry the title, width and the chart and nav that are
  common to all six, and a route group is what lets `spending` itself sit
  outside that layout, since a bare visit there is not a seventh topic.
  "Council Orders" was a seventh topic too, ours, quoting the four orders
  of the Council's agenda of 2 June 2026 -- retired once all four had moved
  to the figure each belongs beside: the enterprise pair to the spending
  bar and Departments tab, the general fund's own order to `revenue`, and
  the free-cash transfer to `reserves`. `council-orders.ts` itself is
  untouched; only the tab that once quoted all four directly is gone.
  Requests and Challenges were one tab, "Requests & Challenges", until pages
  72 and 73 -- two different accounts, not two halves of one -- were split.
  Neither keeps the book's own top heading now, or Challenges' "Budgetary
  Challenges" / "Budgetary Challenges Continued": each tab already says what
  its page is, and repeating that in a heading under it said nothing new.
  "Major Budget Driver - Group Health Insurance" stays, since it names a
  topic the tab label does not. "Budget in Brief" used to be a seventh
  topic, Budget-in-Brief's own two `BudgetTable`s (pages 76-77's forty-four
  departments, page 78's fourteen categories) as two `BudgetColumns`
  bars -- cut once the shared spending bar itself moved from page 78's
  fourteen categories to the same forty-four-department table, and drew
  the identical breakdown one route over. `DEPARTMENTS` and `APPROPRIATIONS`
  stay in `spending/tables.ts`, still read for `SPENDING` and
  `SPENDING_TOTAL`; neither is rendered as its own table or chart any more.
  "Departments" took its slot back once the bar itself turned out to have
  a readability problem of its own: forty-two segments on one scale puts
  Senior Center's $14,500 at a fraction of a pixel, too short to read or
  land a mouse on. `departments/+page.svelte` draws `SPENDING` again, as a
  plain table rather than a chart -- one column of figures, largest first,
  same rows and same order as the bar -- so every department the bar
  carries is also somewhere a reader can just read it. One table now, not
  two charts, since there is only the one bar left to explain, and it sits
  second, right after the goals, rather than back in Budget in Brief's old
  slot next to Challenges -- it is a figure the bar already draws on every
  route, not a topic with a page range of its own to sit in order by.
  Neither Capital Planning nor Departments carries a heading any more,
  for the same reason Requests does not: each is already this tab's own
  name in the nav above it, so a heading repeating it said nothing new.
  References was pulled out of the shared
  layout into its own tab the same way: `BookReferences` used to render
  unconditionally after
  `{@render children()}`, under whichever of the (then five) topics was
  open, so six topics' worth of references arrived whether asked for or
  not; its own tab now answers only when opened, `spending/references`,
  `<BookReferences items={data.references} book={data.book} heading={false} />`
  and nothing
  else on the page, `data` read off `+layout.ts`'s load the same as any
  other route beneath it. `heading` is new on `BookReferences` itself,
  defaulting to shown -- `debt` and `reserves` each title the whole page
  something other than "References", so the heading there is not the
  redundant one -- and false only on this one tab, the same
  no-repeated-heading rule reaching one component deeper. There is no bare
  `/spending` page any
  more, not even a forward: the one link to it, the front page's own chart
  heading, now goes straight to `spending/goals-recommendations`,
  `Router.spendingTab(id, slug)`, and nothing else pointed at the old bare
  URL. The nav between the six is a plain `<nav>` of links,
  `aria-current="page"` marking the open one -- matched on whether
  `page.route.id` carries the slug as one of its own segments, never on the
  URL against a `Router`-built href, and never a plain substring either,
  since a route group's name sits in `route.id`
  (`/budget/fy2027/spending/(tabs)/goals-recommendations`) without ever
  reaching the URL. A segment match rather than only the last one is what
  lets Capital Planning's own item pages, a level deeper still, keep it
  marked current too. No script manages any of this: an ordinary navigation
  is what
  used to need a `live` flag and a hidden-markup fallback for a reader who
  had not hydrated, and Left/Right/Home/End is gone with it -- a plain link
  needs no keydown handler of its own, only Tab and Enter, which every
  browser already gives it. The left column is not a chart of its own: it is
  `BudgetColumns` handed one row instead of two, the same "Spending" column
  the front page draws, reading the same `SPENDING` and `SPENDING_TOTAL` from
  `spending/tables.ts` rather than building the composition a second time --
  one copy, so the front page's column and this page's bar cannot disagree --
  and carrying no `href`, since a bar linking to the page it is already on is
  that page offered twice; it sits in the shared layout, the same on every
  one of the six routes, and answers to none of them. "Capital Planning"
  used to open with a second `BudgetColumns` in place of page 29's own table,
  "5-Year Capital Requests by Category" -- five columns, one per year, plus a
  second bar for two 2028 projects ($90,000,000 for JGW/Tilton and
  $30,000,000 for a new Fire Station) the first left out because they set the
  scale every other category and year was read against. Both charts are gone
  along with the rest of the site's forecasts and planning, and
  `CAPITAL_REQUESTS`, the page-29 table they read, went with them, out of
  `spending/tables.ts` and `spending.spec.ts` both, since nothing on the page
  reads it any more. Pages 30 to 35's own line-item tables, one per category,
  are tabbed in place below the prose -- the `live`/hidden-markup mechanism
  `spending`'s own topics used before they became routes, one level deeper:
  seven tables of one shape are facets of a single dataset rather than seven
  topics worth a route and a bookmark each. Each panel's own heading repeats
  its tab's label exactly ("Vehicles" over a tab already reading
  "Vehicles"), so it is hidden once `tablesLive`, the same no-repeated-
  heading rule the route-level nav follows, reached a level deeper --
  `display: none` rather than deleting the element, since the un-hydrated
  view this same markup renders has no tab bar at all, and the heading is
  what tells a reader stacked past six other tables which one they are on.
  Each keeps only its 2027 column
  now, and only the rows with a figure in it -- the book's other four years
  and the rows that belong to them alone, dropped with the rest of the site's
  history. The book gives eight of these tables, not seven: "Planning &
  Design" carries two line items, both 2029 requests, so trimmed to 2027 it
  has nothing to show -- not even a total the book prints as $0, since it
  prints none at all -- and it is left out of the tab set entirely rather
  than kept as an empty one. The book's own "Grand Total" row sits at the
  foot of the last table (a page-layout accident, not Vehicles' own total)
  and stays there rather than being pulled into its own table. Pages 36 to
  45 -- the same requests again, but only the ones the city actually asked
  for in 2027, each with the department's own case for it and the urgency it
  was given -- used to run as one long "2027 Capital Requests" section under
  the eight tables; each write-up is its own route now, `capital-planning/<item>`,
  and the row it belongs to in the table above links straight to it, which
  the section never let a reader do. Not every row links: only the ~40 with
  a 2027 ask have a write-up at all, and the trim to a 2027-only column left
  exactly those rows standing -- a row with no 2027 figure had no write-up
  either, so nothing here dropped a link the trim did not already drop the
  row for. `<slug>` is
  built from the table row's own label, `sectionSlug`'s rule, rather than the
  write-up's -- the two occasionally spell a project differently ("Highway
  Administration Roof Replacement" in the table, "Admin. Roof Replacement -
  Highway" on its own page), and the table row is what a reader actually
  clicks. Both spellings stay exactly as the book prints them, on the page
  each belongs to; nothing here reconciles them. An item page carries none of
  its own chrome -- no heading override, no back link -- it is the write-up's
  `<h2>` (promoted from the book's own `<h4>`, since it is this page's own
  top heading now) and its two paragraphs, verbatim, sitting inside the same
  `(tabs)` layout every other spending route uses, which is what keeps
  "Capital Planning" marked current in the nav three levels up.
  `Router.capitalRequestItem(id, slug)` builds the link. "2027 Capital
  Funding Recommendation" and "Plan for Funding Major Capital Projects" sit
  above the seven tables now rather than below them -- the reading a reader
  wants before the detail, not after it -- and "What is OPEB?" is gone
  entirely: the paragraph beside it already names OPEB without needing the
  term defined, and the definition itself carried nothing the rest of the
  page depends on. "Preliminary Budget Goals for Fiscal 2027" and "Final
  Recommendations" moved onto `goals-recommendations` despite being page
  73's own text and not page 15's -- they are the book's lead-in to and
  close of "Other Budget Reductions to Create a Balanced Budget", necessary
  there only because the book is a straight run of pages with nowhere else
  to put either, but they are goals and their resolution, not a challenge,
  wherever the book happened to print them. That is also why the tab itself
  is renamed **Goals & Recommendations** (`goals-recommendations`, from
  `Goals`): "goals" alone no longer says what its last two sections are.
- **`revenue`** is `wide: true` and eight routes under its own `(tabs)` group,
  the same split `spending` got first and for the same reason: a reader wants
  to link or bookmark straight into "Tax Levy" the way every other write-up on
  the site is linked, and the shared layout's chart and nav are common to all
  eight rather than particular to one. "2027 Revenue Projection" (the book's
  own first heading on page 48) opens it and carries no heading of its own,
  the same no-repeated-heading rule `spending` established; "State Aid", "Tax
  Levy" and "Local Receipts" are that same page-48 document split into its own
  sub-topics. "State Aid" and "Local Receipts" keep their own book headings,
  since neither repeats its tab label; "Tax Levy" is cut down to its one
  table, "Illustration of Levy Limit Calculation and Usage" -- the book's own
  lead-in (what a levy is, what Prop 2 1/2 limits, inflation's strain on it)
  read as generic DOR/MMA background on a first read, true of any city's book
  in any year, while the table is Haverhill's own math: its 2027 column is
  where $146,107,374 -- the same figure page 78 prints as this book's own Tax
  Levy, charted on the front page, the revenue bar, and the Summary tab --
  comes from, and 5a even names a specific local borrowing, "Consentino". The
  table's own caption went with the prose, for the same reason: "Illustration
  of..." was the phrase reading as a stock example rather than the city's own
  figures. "Local Receipts" tabs its own seven category tables (Local Excise
  Taxes, Other Local Receipts, Fees, Department Revenue, License & Permits,
  Fines & Investments, Other Available Revenue) in place below the shared
  intro, the same `live`/hidden-markup mechanism `spending`'s own Capital
  Planning tab uses for its own seven category tables -- each keeps its own
  book heading and prose, unlike Capital Planning's bare tables, but the
  reason is the same: seven facets of one page's worth of receipts, not
  seven topics worth a route and a bookmark each. Each panel's own heading
  repeats its tab's label exactly, so it is hidden once `tablesLive` --
  `display: none`, not deleted, so the un-hydrated view still has it and a
  reader stacked past six other categories can tell which one they are
  reading -- the same no-repeated-heading rule the route-level nav follows,
  reached a level deeper, and the same fix Capital Planning's own seven
  tables got on `spending` for the identical redundancy. "Summary" is page
  64 with
  the 10-year forecast of page 67
  behind it; "Budget in Brief" is page 78's revenue table, page 79's tax bill,
  and order 13.3 ("What the Council Raised"), which sits here rather than
  anywhere else on the page because it reconciles against the same
  $285,272,159 this tab's own table states. "Revenue Sources" is ours, the
  same reason "Departments" is on `spending`: the revenue bar has fifty-four
  segments once every source table the book gives (state aid's six Cherry
  Sheet lines, excise, fees, department revenue, license & permits, fines &
  investments, each opened out of the finer table pages 48 to 63 give it
  rather than left at page 78's fourteen coarse rows) is charted, and
  Constable License Fee has nothing to chart at all this year while Farm
  Animal Excise's $1,500 is a sliver of Tax Levy's $146,107,374 -- too short a
  segment to read or land a mouse on. `sources/+page.svelte` draws
  `REVENUE_DETAIL` again as a plain table, largest first, the same rows and
  order as the bar, and sits second, right after the opening narrative, the
  same slot "Departments" took on `spending`. `REVENUE_DETAIL` and
  `REVENUE_TOTAL` live in `revenue/tables.ts` next to the seven new source
  tables (`STATE_AID`, `EXCISE`, `OTHER_LOCAL_RECEIPTS`, `FEES`,
  `DEPARTMENT_REVENUE`, `LICENSE_PERMITS`, `FINES_INVESTMENTS`) it is built
  from, read by this page's own bar, the front page's revenue column, and the
  "Revenue Sources" table alike -- one copy, the same reason `SPENDING` and
  `SPENDING_TOTAL` sit in `spending/tables.ts` rather than being assembled
  separately by each of their own three consumers. "Fire" names a row in both
  `FEES` and `LICENSE_PERMITS` -- a fee for a detail and a fee for a license --
  so `REVENUE_DETAIL` renames each to "Fire Fee" and "Fire License" for the
  chart; the tables `<BudgetTable>` still renders on the page keep the book's
  own unrenamed "Fire" in both. `revenue.spec.ts` proves every source table's
  Grand Total against the coarse page-78 row or rows it replaces, the same
  check `spending.spec.ts` runs for `DEPARTMENTS` against `APPROPRIATIONS`.
  References is last, the same tab-of-its-own `spending` uses, listing
  "Spending" and "Fiscal Reserves" -- the other two buckets this page's own
  prose discusses (the free-cash paragraphs under "2027 Revenue Projection",
  the general-fund reconciliation under "Budget in Brief") without being this
  page's own subject.
- **`src/lib/BudgetTimeline.svelte`** draws page 13, the budget calendar, as the
  footer of _every_ page of a book, fixed to the bottom of the window: a row of
  twelve boxes
  with a mark showing where today falls in the process. The site's attribution
  line is fixed under it -- `bottom-0` to the calendar's `bottom-10`, which is
  `SiteFooter`'s own fixed 40px -- rather than sitting at the end of the flow,
  where it came _above_ the calendar: the site's one line of its own words,
  wedged between the reading and the city's own process. It is rendered by
  `budget/+layout.svelte` and not beside the calendar in `fy2027/+layout.svelte`,
  because the calendar is one book's and the attribution is every page's.
  `budget/+layout.svelte` pads
  every book page by more than the two are tall (`pb-38`), since a fixed footer cannot
  push anything out from under itself; the single-screen sections'
  `calc(100vh - 221px)` is unchanged by the move, the same 40px being subtracted
  either way. It is a drawing rather than a section of its own,
  and its entries are `budget-calendar.ts`, loaded by `fy2027/+layout.ts` so the
  footer sits under the sections as well as the front page — which is what lets
  the bar at the top carry no source link on any page. A box
  holds a date and a summary — the only text on these pages that is not the
  book's — and the book's own sentence comes up as a tooltip over the box on
  hover or focus, drawn outside the scrolling strip because `overflow-x` clips
  vertically too, and sits hidden in the box for a screen reader. Nothing else
  is in the footer: no label, no today's date, only the boxes and the mark. Two
  boxes carry a `PDF` link: a step that produced a document the city published
  hangs it there, so the budget book comes off "Final review" and the Council's
  appropriation orders off "Public hearings", the run of hearings the agenda of
  2 June sits inside. The book's box opens it at whatever page the reader is on
  — a section's own page, the front of the file on the book page — which is the
  deep link the bar used to carry as "Original Source". The stage the process has
  reached, meaning the last entry that has begun, is the one box in pale green,
  against the pale blue of the entries behind it and the white of those ahead. Boxes
  are evenly spaced because two entries are a day apart; only the mark is placed
  by date. Today comes from
  `+page.ts` at build time so the mark is in the served HTML, and the component
  replaces it on mount with the reader's own date.
- **`src/lib/router.ts`** builds _every_ internal URL. Never write a path inline
  and never use SvelteKit's `resolve()` — `Router` applies `base` (the
  `BASE_PATH` env knob for a non-root deploy) exactly once, and
  `svelte/no-navigation-without-resolve` is disabled because of it.
- **`src/lib/calendar.ts`** holds the pure date/grouping helpers, deliberately
  outside the component so they unit-test without rendering. All dates are
  `YYYY-MM-DD` strings and `Date.UTC(...)`; the local-time constructor shifts
  meetings into the wrong cell west of UTC.
- **SvelteKit is configured inside `vite.config.ts`**, not `svelte.config.js` —
  there is no such file. Runes mode is forced for everything outside
  `node_modules`.
- `src/lib/paraglide/` is generated (gitignored); `src/stories/`,
  `src/lib/vitest-examples/` and `src/routes/demo/` are `sv create` scaffolding
  the e2e suite still drives.

## Writing a document page

See [docs/document-pages.md](docs/document-pages.md) for the full procedure. The
rules that bite:

- The page is the write-up and nothing else — no `<script>`, no title, nothing
  restated from `meetings.json`. It renders inside `<article class="prose">`,
  so plain semantic markup is enough and headings start at `<h2>`.
- Transcribe the document verbatim. Do not paraphrase or write prose of your
  own; the city's numbering and wording are kept as printed. Only the agenda
  outline is transcribed, not the packet behind it.
- Outbound links get `target="_blank" rel="external noopener noreferrer"`.
  Literal `{`/`}` must be written `&lbrace;`/`&rbrace;`.
- Time, room, remote link and standing notices go in a sibling `+page.ts`
  returning `{ details: … }` (`MeetingDetails` in `src/lib/calendar.ts`) — never
  in the prose, and only when the document states them. It is `details` and not
  `meeting` because a `Meeting` is a sitting, with documents under it. Clock
  times from `meetings.json` are unreliable and are never displayed.
- Where an item names a specific street address, add `$lib/AddressMap.svelte`
  under the table or paragraph that states it, with coordinates looked up once
  by hand against Nominatim (see docs/document-pages.md#mapping-an-address) —
  never for the meeting's own location, which keeps `mapQuery`'s plain search
  link, and never where the lookup only resolves to a street rather than the
  address itself.
- An item page's `+page.ts` returns `{ item: { title } }`.
- PDF pages cut out for one item are cut into `excerpts/<id>/` and linked with
  `Router.excerpt(...)`; `.cache/` is gitignored, so re-cutting means
  re-fetching the original. **`excerpts/` is gitignored too and a new excerpt
  is not published until `npm run excerpts:upload` has run** -- see the store
  below.

**An Instagram story is drawn here and posted by hand.** `npm run story`
(`scripts/make-story.mjs`, pure parts in `scripts/lib/story.mjs`) reads the next
City Council write-up, takes up to six of its linked agenda items -- the city's
own titles, `details.highlights` first, then hearings, ordinances and unfinished
business ahead of petitions and proclamations (`SECTION_WEIGHT`, hand-kept;
`--items 8.1,10.1` overrides) -- and renders a card to
`.cache/stories/<meeting id>/story.png`, printing the meeting page's URL. Nothing
publishes: the Instagram API cannot attach the link sticker, which is the only
tappable link in a story, so the intended use is the day before a sitting, once
`transcribe` has written it up. `CHROMIUM_PATH` points at a browser when
Playwright's own is not the installed build.

## What needs attention

Every run ends with a "NEEDS YOUR ATTENTION" block: complete counts by reason --
no date at all, a filename contradicting the date, a broken link -- and the
address of `/attention`, where every one is listed and settled. **That page
exists only under `npm run dev`**: `src/routes/attention/+layout.server.ts`
sets `prerender = false` and 404s unless `dev`, which is what lets it carry
buttons that write to `reviews.json`, `meetings.json` and the issue pages'
`leads.json` / `sources.json` (`resolveRecord` in `scripts/lib/attention.mjs`,
`markIssueItems` in `scripts/lib/issue-marks.mjs`, the latter also behind
`issues:mark`). It replaced `.cache/needs-attention.txt`, a flat file nobody
could scroll; an answer is written to both `reviews.json`, which survives a
rebuild, and the stored record, which is what the next build reads. Keep the
route out of the sitemap and never link it from a page that is built. The
summary used to print fifteen and "and 62 more", which named the
problem without giving anyone a way to work through it, so `printAttention` in
`scripts/lib/attention.mjs` replaced it and is deliberately the last thing a run
says. Broken links come from `npm run links:check` (a HEAD each, cached in
`.cache/link-status.json`, a step of `metadata:update`); whether a URL resolves
is a fact about the city's site today rather than about the record, so it is not
stored in `meetings.json`. 72 of 2,207 files are currently dead, 59 of them on
the retired `cityofhaverhill.com` domain. **A record is silenced from `reviews.json`**:
`needsReview: false` answers a question about a date and only the date groups
honour it, while `settled: true` is the general "a person has looked at this" and
is the only thing that silences a broken link, whose date was never in question.
The report prints each record's `reviews.json` key ready to paste, since working
it out by hand is the friction that stops anyone answering these. **`gone: true`
beside `settled` drops the document from the site**: `src/lib/meetings.ts`
filters those out before grouping, so a sitting whose every document is gone
gets no page at all -- 84 documents and 8 sittings today. They are not shown as
broken links, because an entry whose only offer is a 404 wastes the action it
invites; the footer says how many in one line. The flag lives in `reviews.json`
rather than the gitignored link cache because the site has to know and a build
cannot check a URL.

## Checking a flagged record

A run flags a record when its title and its PDF's filename disagree about the
date. `npm run cache -- --review` downloads just those into `.cache/`, named by
document id under `documents/` and symlinked under the city's own filename in
`by-name/` -- the latter being what the run summary prints. Read the date off
the first page and settle it in `reviews.json`. Most flags are a scan date
rather than an error, and about two thirds of the flagged documents are scans
with no text layer, so they have to be read by eye. The cache is gitignored and
disposable; it used to be a side effect of the PDF-to-HTML pipeline and was lost
when that went, which is why the flags outlived the means of answering them.

## Deployment

Push to `main` triggers `.github/workflows/deploy.yml`, which runs `npm ci` and
`npm run build` and publishes `build/` to GitHub Pages. No tests run there and
nothing is scraped. `static/CNAME` and `static/.nojekyll` are part of the build
on purpose — see [docs/deployment.md](docs/deployment.md).

**The excerpts are not in the build, and the bucket holding them is their only
copy.** 622 files weighing 483 MB, pages cut out of a document's PDF so an item
resting on one letter can link to that letter rather than to a 200-page packet.
They were 63% of an artifact that had reached 767 MB against Pages' 1 GB
ceiling, and that is where the deploy stopped finishing: the job sat in
`syncing_files` for ten minutes and aborted, twice, with the build green both
times. So they live in Google Cloud Storage — `infra/` is the bucket (OpenTofu,
applied by hand), `Router.excerpt` returns an absolute URL into it rather than a
path on this site, and `npm run excerpts:upload` publishes one. **The store's
name is spelled in three files** — `infra/variables.tf`, `EXCERPT_ORIGIN` in
`src/lib/router.ts` and `scripts/lib/excerpt-store.mjs` — because three systems
need it in their own language at moments none of them can read the others, and
`scripts/lib/excerpt-store.spec.mjs` fails when they drift. Moving the store is
one line of `router.ts` and a rebuild, the site being fully prerendered; a
subdomain is the intended next step and needs more than a CNAME, since a CNAME
to a bucket serves HTTP only. See [infra/README.md](infra/README.md).

What this does _not_ address is what is still in the artifact. Over half of
its 283 MB was `/calendar/day` and `/calendar/week`, a page per day and per
week of the record; the 10,906 day pages were cut on 2026-12-13 -- crawlers
spent their visits walking them, and a date is now plain text wherever the
calendar draws one -- which leaves the week pages, 1,558 files and 29 MB.

## Quoting sources

**A quote from a source is copied exactly, never edited, rephrased or guessed.**
This applies on every page, authored or transcribed, whenever the user asks for
information from a specific document, record, article or video:

- Open the source itself and copy the words exactly as printed, including
  spelling, capitalization and punctuation. Cite where they came from (the PDF
  page, section, or timestamp) so a reader can check them.
- Never fill a quote from memory, a search summary, or another site's account
  of the source. If the source cannot be opened or the words cannot be found in
  it, say so instead of supplying something close.
- Any change to a quote, whether shortening it, adding `[…]` or `...`,
  fixing a typo, or changing tense, is proposed to the user first, showing the
  exact original beside the edited version, and is used only once the user
  approves it.
- A paraphrase is not a quote. When the page summarizes a source in its own
  words, it carries no quotation marks, and the summary must not add facts,
  numbers or certainty the source does not give. A number comes from the
  source's own table or text, never estimated.

The issue pages are meant to convince readers who check the sources, so one
misquoted line undercuts everything else on the page.

## Style

Prettier config is non-default and enforced by `npm run lint`: no semicolons,
double quotes, 2-space indent, trailing commas, 100-column width. Comments in
this codebase explain _why_ a thing is the way it is, often at length; match
that when touching them.

**There are two heading scales and `src/routes/layout.css` holds both.** A
page here is either a **transcription** or **authored**, and a heading means
the opposite thing in each. A transcription's headings are the city's own,
sitting under a title the layout already drew, so inside a `prose` container
h2 descends from 1rem and h3/h4 get quieter still. An authored page — `/issues/drought`,
each `/projects/*` write-up — draws its own `<h1>` and its h2s are section
breaks in our structure, so they get _louder_: h1 `text-2xl`/bold/tight, h2
`text-lg`, h3 `text-base`, h4 `text-sm`, all `font-semibold text-slate-900`.
**Write a plain `<h2>` and the right one applies.** Every authored page used
to hand-write those utilities on every heading and the copies had drifted —
one page's h3 was `text-base font-semibold`, another's a bare `font-semibold`,
a third's `font-medium` — while a page that wrote plain tags got neither scale
and came out flat. Both scales now live in one file and the twelve call sites
that duplicated them are gone, so a heading class on an element means a
deliberate departure: `BackgroundNote`'s quiet `text-base` h2,
`polling-places`' `text-sm`, the accordion summaries in `reserves` and `debt`,
and the one meeting write-up that wants `text-lg` against the transcription
scale. The authored rules are `@layer base`, so a utility always wins and
every `prose` rule outranks them without being named — the typography plugin
writes into `@layer utilities` and the transcription scale is unlayered to beat
it. Spacing between plain blocks is there too, on `:not([class])` only:
anything carrying a class lays itself out, which is what keeps the calendar's
month-count line tight under its heading.
