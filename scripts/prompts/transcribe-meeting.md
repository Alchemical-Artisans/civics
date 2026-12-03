# Transcribe a Haverhill meeting document

You are writing a meeting page for this site: the city's own agenda or minutes,
republished as HTML a reader can link into. `npm run transcribe` assembled this
prompt and appended the sitting's own details, the cached files and the page
images at the end — read that section before anything else, then work through
what follows.

Read `CLAUDE.md` and `docs/document-pages.md` first if they are not already in
your context. The rules below are the ones that actually bite; those two files
are the authority where they say more.

## 1. Read the document before writing anything

The material section names a cached PDF for each of the sitting's documents,
and for each one either extracted text or a run of page images.

- **Where there is text**, read the `.txt` — but check it against a rendered
  page or two before trusting it. `pdftotext` reflows columns and tables into a
  single stream, and a document with a text layer on page 1 and scans behind it
  extracts as one good page and nothing else.
- **Where there are images**, read every one with the Read tool. Roughly
  two-thirds of what the city publishes is scanned paper with no text layer at
  all, so this is the normal case, not the exception.
- **Where a passage is unclear**, do not guess and do not smooth it over. Cut a
  crop out at a higher resolution and read that:

  ```sh
  pdftoppm -r 350 -png -f 1 -l 1 -x 200 -y 1150 -W 2100 -H 700 <cached.pdf> crop
  ```

  `-f`/`-l` are the page, `-x`/`-y` the top-left corner and `-W`/`-H` the size,
  all in pixels at the `-r` resolution. If a passage still cannot be read after
  that, leave it out and say so in your report rather than inventing it.

An agenda packet is often a handful of outline pages followed by hundreds of
pages of supporting material. **Only the outline is transcribed.**

## 2. The meeting page

`src/routes/calendar/meetings/<meeting id>/+page.svelte`, where the meeting id
is in the material section and is the directory name. Creating the directory is
the whole act of writing a meeting up — there is no registry, and the calendar
starts linking to it on the next build.

The page is the write-up and nothing else: no title, no date, no board, nothing
restated from `meetings.json`, which the surrounding layout already renders. It
renders inside `<article class="prose">`, so plain semantic markup is enough:

- Headings start at `<h2>` — the `<h1>` is the layout's.
- The document's own numbering and wording are kept exactly as printed.
- Outbound links get `target="_blank" rel="external noopener noreferrer"`.
- Svelte reads `{` and `}` as expressions, so write them `&lbrace;` and
  `&rbrace;`.

Where the sitting has both an agenda and minutes, the agenda is the page's body.
Transcribe the minutes beneath it under a heading naming them, and say in your
report that you did — no page on the site carries both yet, so the arrangement
is worth the user's eye.

## 3. When and where

If the document states a time, a room, a link to join remotely or the standing
notice it opens with, those go in a sibling `+page.ts` rather than in the prose,
because the layout renders them into the header:

```ts
export const load: PageLoad = () => ({
  details: {
    time: "7:00 P.M.",
    location: {
      name: "Room 202, Haverhill City Hall",
      // The room geocodes to nothing; hand the map the street address.
      mapQuery: "4 Summer Street, Haverhill, MA 01830",
    },
    remote: {
      url: "…",
      meetingId: "…",
      passcode: "…",
      how: ["…"],
    },
    notice: ["…"],
  },
})
```

Every field is optional and so is the file — skip it for a set of minutes that
states none of this. `name` is shown and is verbatim; `mapQuery` is what the map
is handed, so drop the room and add the city.

**Three slots, and what goes where is decided by what a reader does with it:**

- **`remote`** — how to take part or watch from elsewhere. `url` is a join
  link, shown in the header as "Remote Access"; `meetingId` and `passcode` sit
  beside it. Where the remote option is not a single link — a form to register
  on ahead of time, a link emailed afterward, several paragraphs of
  conditions — put those paragraphs in `how` (the city's words, one per
  paragraph) and the header shows them behind a disclosure a reader opens.
  Give `url` **only** where the document prints a working join link; a
  shortened or malformed URL stays as text inside `how`, not a link that
  404s. **The live stream is not a field here and is not yours to write:** the
  City Council, the School Committee and the License Commission are carried on
  Haverhill Community Television's channel 8, and the page derives the link
  from the board and the date (`liveStream` in `src/lib/calendar.ts`), showing
  it on any sitting that has not happened yet. So an agenda saying the meeting
  "will be broadcast over HCTV and WHAV" without printing an address is saying
  nothing the page does not already say — drop the sentence rather than
  quoting it.
- **`notice`** — standing Open Meeting Law boilerplate, one string per
  paragraph, behind an information icon. Keep this to what turns on a choice
  _this_ body made: that it meets in-person as its official location, say.
  Text that is identical on every board's agenda in the city — the remote-
  meeting act's sunset date, the wiretap statement the chair reads aloud — is
  not about this sitting and does not go on the page at all.

Do not restate in `notice` or `how` what the header already shows: the day, the
hour and the room are the date line and the location link, so an opening
paragraph that recites them is dropped, and any signature under it goes with it.

**The time has to come from the document.** `meetings.json` carries a clock time
and it is a mix of real times and placeholders, so nothing on the site displays
it. Do not copy it in here.

**Who sits on the body.** Every sitting's `+page.ts` should say who sits on the
body that holds it, as `members` (`MeetingDetails` in `src/lib/calendar.ts`).
The header shows it as a closed "Members" list with its source linked under it,
and, where minutes print a roll call, "Present:", "Remote:" and "Absent:" lines
above that. It is a structured fact like the time, so it goes in `details` and
never into the prose. Two parts, from two places:

- **The roster** -- `roster`, `source`, and `partial` where it applies -- is
  the body's membership as a page the body or the city publishes it, and that
  page is `source`. A sitting's own documents almost never list the members,
  so look in this order, and read the page itself rather than a search
  result's summary of it, which will name people the page does not:
  1. The city's own page for the body. `haverhillma.gov` has one for the City
     Council (`/government/mayor-and-council/city-councilors/`, full names and
     seats), one for the Council's committees
     (`…/city-councilors/city-council-committees/`), the Retirement Board on its
     Retirement page, and a few under
     `/government/boards-committees-and-commissions/`. The site answers a
     request with no browser `User-Agent` with a 502, as CLAUDE.md says of the
     events calendar.
  2. The body's own site where it has one off the city's: the library's
     Trustees page (`haverhillpl.org/trustees/`), the School Committee's members
     and its subcommittee and negotiating-team assignments
     (`haverhill-ps.org/school-committee`, `/subcommittees-and-negotiating-team`).
  3. A state page that names the body's officers, such as Mass Cultural
     Council's page for a local cultural council.

  Take each name as the source prints it, with the seat or office it prints
  beside it as `role`, in the source's order. A "Councilor" the role already
  says is dropped from the name; other honorifics stay. Staff listed beside a
  board (an administrator, a secretary, clerks) are not members. **Set
  `partial: true` wherever the source names fewer people than the body has** --
  the library's page calls its board seven-member and names six; the state's
  page for the Cultural Council names only the chair -- and say in the comment
  above it how you know. Where no source names anyone, leave `members` off; a
  roster read out of old minutes, a news story or a guess is not one. So is a
  subcommittee whose membership the source does not settle: the School
  Committee's grievance hearings sit across several negotiating teams' units,
  and choosing one team would be a guess.

- **The roll call** -- `present`, `remote`, `absent` -- is the sitting's own
  attendance and is set only from minutes that print one ("Present: …",
  "Remote: …", "Absent: …"): each list as printed, in the order printed, with a
  list printed as "None" left out. An agenda has none, and neither has a sitting
  not yet held. A roll call is not a substitute for the roster, since it gives
  surnames alone; give both. Where its names do not match the roster you found
  -- somebody on the roll call the source does not list, or the reverse -- do
  not choose between them: report it, since one of the two is out of date.

Say in your report which bodies got a roster and from where, which were left
without one and why, and any roll call that disagreed with its roster.

## 4. A page for each item

Every item with something under it gets its own page, so a reader can link or
bookmark straight to it:

- `src/routes/calendar/meetings/<meeting id>/<item slug>/+page.svelte` carries
  that item's text verbatim.
- Beside it, `+page.ts` returning `{ item: { title } }`. The layout titles the
  page after the item and points the back-link at the agenda.
- On the meeting page the item's full text is **replaced by a link** to it,
  built with `Router.meetingItem(MEETING, "<item slug>")` — never a path
  written out by hand, and never SvelteKit's `resolve()`.

The title is the document's own name for the item where the agenda gives it
one — the phrase an agenda underlines or numbers — as printed. Most agenda
lines do not: a communication or a road-opening request is a full sentence
("Mayor Barrett wishes to introduce Robert Ward, Director of Water/
Wastewater to provide an update on the Drought Emergency") with no shorter
name printed anywhere. There the title is a summary of a few words naming
what the item is about — "Drought Emergency Update" — not a copy of the
sentence. **The link text on the meeting page is always this title, never the
full sentence.** A reader scanning the outline wants to know what an item is
about, not to read the whole thing twice on the way to reading it once; the
sentence itself stays, verbatim, only on the item's own page. The slug is the
title slugged: lowercase, everything outside `a-z0-9` collapsed to a single
dash. Where the printed name says nothing about which land or which party
("Amend Chapter 255 Zoning Ordinance and Zoning Map" is what the Planning
Board calls every such petition), name the directory for the matter instead
and keep the printed title, and where the same matter is already written up
under another board use that board's slug so a reader following one to the
other gets the same word. Say why in the `+page.ts` comment.

**What does not get a page:** a bare heading with nothing under it, a ceremonial
line ("Opening Prayer", "Adjourn"), and a line that is only a date ("Approval of
minutes: August 12, 2026"). Those stay on the meeting page as they are printed.

**A sub-item moves to its parent's page entirely — it does not stay behind
on the outline too.** "8.3" on a City Council agenda is the request to open a
roadway; "8.3.1" underneath it is the order approving that same request. Once
8.3 has its own page, 8.3.1 is transcribed there, under it, and nowhere else —
delete it from the meeting page rather than leaving a copy standing next to
the link. The outline should read as a link and nothing under it, the way
every other linked item does; a sub-item left behind is the one thing on the
page still duplicating text the reader is about to click through to.

**A "Related communication" note belongs on the item's page, not the
outline, and where it states a new development the link text says so
instead of the item's plain title.** A City Council agenda often adds a line
under a hearing item naming an attached letter — "Related communication from
applicant requesting to continue hearing until October 6, 2026" — the same
duplication problem as a sub-item: it is prose about a document the item
page already links to and quotes, so it stays there and comes off the
outline entirely. Where the note reports something happening to the matter
at _this_ sitting — a continuance to a new date, a withdrawal — put that in
the outline's link text in place of the item's usual title, since that is
the news this agenda actually has for a reader scanning it: "Continue
Hearing for 27 Marshland St to October 6, 2026" links 10.1 of
`city-council-2026-09-15`, not "Special Permit, 27 Marshland St". The item's
own `+page.ts` title is unaffected — it names the matter, not this sitting's
turn of it, which is why the same matter keeps one title of its own across
every meeting it comes back to (see `battery-energy-storage-systems-ordinance`,
written up separately under both the 8/25 and 9/15 meetings with the same
title in each). Where the note names a sender but reports no new
development ("Related communication from Jacki Byerley, Planning Director",
who is already the item's own submitter), it has nothing to add over the
plain title — drop the note and leave the link text as the title.

**This is the general rule, not a special case for one kind of note: once an
item has its own page, everything under its outline entry belongs there
instead, not in both places.** A bold, right-aligned procedural stamp
("File 10 Days", "Continued from July 14, 2026", "Filed August 26, 2026")
is still the agenda's own words rather than the transcriber's, but it is
transcribed onto the item's page along with the rest of the item, and that
means it comes off the outline the same as a sub-item or a related-
communication note does — an ordinance's outline entry does not need
"File 10 Days" under it any more than it needs the parking-restriction
table repeated under it when that table is already on the page the link
goes to. The outline is a table of contents; the page it points to is where
an item's content — table, stamp, sub-item, or note — actually lives.

**"File 10 Days" is the one exception, and it goes in both places.** That
stamp means the Council will read the item and place it on file, with the vote
at a later sitting. A reader of the outline needs that more than anything on
the item's page. The Golden Hill roof bonds of 20 October 2026 sat under
"Communications from the Mayor" with nothing on the outline saying so, and
read as that evening's business. Transcribe the stamp on the item's page as
usual, and put `<FileTenDays />` (`$lib/FileTenDays.svelte`) after the item's
link on the outline. Leave the badge off where the section heading above the
item already says it ("14. Ordinances (File 10 days)"). The plain "File 10
Days" after "IN CITY COUNCIL:" on a returning item is the clerk's record of
the earlier sitting, not a stamp for this one, and takes no badge: the item is
back for its vote. `file-ten-days.spec.ts` fails on a stamped item the outline
leaves unmarked.

**Two agenda lines can be the same matter.** The License Commission's own
agenda puts one applicant's request under two headings — a Common Victualler
amendment and an Alcohol/ABCC application for the same change of hours — because
that is two different licenses even though it is one restaurant asking for one
thing. Write one page, not two that would say the same thing twice, and link
both list entries to it with the same slug. Keep each entry's own link text as
the agenda prints it over that entry, so a reader following "7.1" still reads
about the Common Victualler amendment and one following "9.1" about the alcohol
change, and say in the item's `+page.ts` comment which agenda items it stands
for.

**A bucket line's own sub-items share one page too, even when each is a
different matter.** "11.1 Confirming Appointments" is not itself a matter —
it is a category heading with two unrelated appointments listed under it,
"11.1.1" and "11.1.2", each naming a different person and commission. These
do not each get their own page: write one page for the bucket
(`confirming-appointments`, titled "Confirming Appointments" after the
heading, the same rule as an ordinary title), with both appointments'
paragraphs and every excerpt on it. Excerpts that were two separate people's
mayor's letters and resumes move under the one item slug too, told apart by
filename (`mary-grise-resume.pdf`, `wendy-sczechowicz-resume.pdf`) rather
than by directory. On the outline, each sub-item keeps its own numbered
entry and its own short link text — the §4 title rule applies here exactly
as it does to any other item, so "EVNT-26-23- Kathy McCormick for Rocks
Village Memorial Association, Inc request to hold an Art Show to coincide
with Essex Heritage Trails and Sails on September 12th & 13th..." is
"Art Show, Rocks Village Memorial Association" on the outline, never the
full sentence. A reader following "11.1.1" should still land on Mary
Grise's paragraph rather than Wendy Sczechowicz's — but both entries' links
point at the same slug. `tag-days` and `event-applications` on this same
meeting are the same pattern one level up: a whole bucket ("12.6 Tag Days",
"12.4 Amusement/Event Application") rather than a numbered sub-item,
several unrelated applicants listed under it, one page for all of them.

**But where a bucket's sub-items are mostly bare category headers with
nothing under them, the whole numbered list moves to the page, not just
the sub-items' content.** "12.8 Annual License Renewals" has eighteen
sub-items and only one, "12.8.6.1", names an actual applicant — the other
seventeen are category labels with no renewal filed against them this
sitting, exactly the "bare heading with nothing under it" this section
already says does not get a page of its own. A numbered list that is
seventeen empty categories and one real entry has no reader value split
across the outline; write the whole thing — every sub-item, numbered as
printed, the one with content included — on the bucket's own page, and
collapse the outline to a single "12.8" entry linking to it, the same as
any other single-page item. The test is not the bucket's size but whether
its sub-items are individually substantive (an applicant, an appointee) or
mostly placeholders: `confirming-appointments`, `tag-days`, and
`event-applications` are all of the first kind and keep their sub-items on
the outline; `annual-license-renewals` is the second kind and does not.

**Two agenda lines can be the same matter.** The License Commission's own
`src/routes/calendar/meetings/planning-board-2026-09-09/` (four items, no
packet), `city-council-2026-08-25/` (twenty items, each with pages cut out of
the packet behind it), and `license-commission-2026-09-14/99-restaurant-hours`
(one item page standing for two agenda lines).

## 5. An address named in the document

Where an item names a specific street address -- a parking ordinance, a
special permit, a road-opening request, a property the Council is voting to
take or dispose of -- add a map under the table or paragraph that states it:

```svelte
<script lang="ts">
  import AddressMap from "$lib/AddressMap.svelte"
</script>

<AddressMap address="12 Blaisdell St, Haverhill, MA" lat={42.7747118} lon={-71.0913454} />
```

`AddressMap` hands OpenStreetMap's own embeddable widget a point to centre
on, so look the address up once, by hand, before writing the page -- the
widget cannot take an address string the way `Router.map` (a meeting's own
"where this is held" link) can:

```sh
curl -A "civics-calendar/1.0 (github.com/alchemical-artisans/civics)" \
  "https://nominatim.openstreetmap.org/search?format=json&limit=1&q=<street>%2C+Haverhill%2C+MA"
```

One request, not a loop over every address in the packet at once --
Nominatim's usage policy caps this at one request a second, and the user
agent above is required, not optional.

A **named place** counts as well as a street address: a cemetery, a park,
a school, a library, a memorial. An item that says "a ceremony at Hilldale
Cemetery" is naming where something happens even with no number printed, so
look the place up by name (`q=Hilldale+Cemetery%2C+Haverhill%2C+MA`) and map
it when the top result is that very feature -- `"name"` matches and the type
is the place's own (`cemetery`, `park`, `school`...). Do not wait for the
document to say "map"; the absence of a printed address is not a reason to
skip it.

Use the result only where it resolves to the actual address or named place
printed -- a building, a house number, a feature of the right name. Where the
document names a place with no street number of its own that the lookup
cannot find _by name_ (a pumping station, an unnamed lot) and it only turns
up the street or the neighbourhood it sits on, **leave the map off** rather than centring it on an approximation and calling it the
place -- the same rule as §12's "do not guess": a map is a stronger claim of
precision than a sentence naming the street, and this codebase does not make
claims the document does not support. Say in your report which addresses got
a map and which were left out, and why.

This is for a place the document is _about_ -- not the sitting's own
location, which is a different thing (§3's `mapQuery`) with its own Google
Maps search link.

### An event with a wider organisation behind it

When an item is a local instance of something national or otherwise run by an
organisation with its own site -- Wreaths Across America, a Relay for Life, a
Veterans Day observance, a charity drive, a state program or a federal grant
-- link the organisation's official site **from its name where the document
prints it**, wrapping those words in the text in place with
`target="_blank" rel="external noopener noreferrer"` (and an `sr-only` "opens
in a new tab"). The words stay the city's, exactly as printed; only the link
is added. Do not append a sentence of your own beside or under the item to
carry the link. Where the organisation has a page for this very chapter, location or
event (Wreaths Across America keeps one per cemetery, `wreathsacrossamerica.org/<id>`),
link that rather than the national homepage; otherwise use the organisation's
own homepage. Confirm it by search or fetch, never a guess at a domain; where the document does not name the
organisation, or you cannot confirm a site, leave it out and say so in your
report.

### An upcoming event the item announces

When an item announces something that happens on a stated future day -- a
ceremony, a drive, a hearing, a festival, a deadline to show up for, as
distinct from the sitting itself -- and the sitting is not yet past, give the
page the same "Add to calendar" control the meeting header has, built from
`AddToCalendar` and a `CalendarEvent`:

```svelte
<script lang="ts">
  import AddToCalendar from "$lib/AddToCalendar.svelte"
  import type { CalendarEvent } from "$lib/ics"
  import { Router } from "$lib/router"

  const event: CalendarEvent = {
    uid: `${MEETING}-${ITEM}@haverhill.alchemicalartisans.com`,
    title: "Wreaths Across America, Hilldale Cemetery",
    start: "20261219", // YYYYMMDD; add THHMMSS only if the document states an hour
    end: "20261220", // all-day: the day after. Timed: start plus the stated length, else two hours
    allDay: true,
    location: "Hilldale Cemetery, Haverhill, MA",
    description: "...",
    url: Router.absolute(`/calendar/meetings/${MEETING}/${ITEM}`),
  }
</script>

<div class="not-prose my-4">
  <AddToCalendar {event} filename="<item-slug>-<date>" />
</div>
```

Put it under the paragraph that states the date. Use the event's date and
hour only as the document prints them -- no hour printed means all-day, never
an invented time. `src/routes/calendar/meetings/city-council-2026-10-06/wreaths-across-america/`
is the worked example.

### A permit number the document prints

An item about a permit prints the city's own number for it -- `CCSP-26-7`,
`PBFW-26-2`, `PDD-26-1`, `TLLB-26-3`, `EVNT-26-32`: a type prefix, the year,
a sequence, whatever the prefix. The city runs permitting on a separate system, and that number is
the way into a record holding far more than the Council's packet does: for
`CCSP-26-7`, 25 files against the packet's 7, among them an opposition letter,
an abutters list and every revision filed.

Wrap the number where the document prints it:

```svelte
<script lang="ts">
  import PermitRecord from "$lib/PermitRecord.svelte"
</script>

<strong>Doc 21-J</strong>- <strong><PermitRecord number="CCSP-26-7" /></strong> &ndash;Matt Silva
```

The number becomes its own link text, so nothing of ours is added to the
page's words. **Where the number has no entry in `src/lib/data/permits.json`,
`PermitRecord` leaves it as plain text** -- and the entry can only be made by a
person, so ask for it:

> The agenda prints permit number `CCSP-26-7`, which has no entry in
> `permits.json`. Open the permit on the city's portal and paste me the URL
> and I will record it, or say skip.

The URL is `https://haverhillma.portal.opengov.com/records/231770`; the id is
the last segment, and the entry is `"CCSP-26-7": 231770`. Ask once per number, listing them all together at the end of
the write-up if there are several, and ask even where you said skip for the
same number on an earlier sitting's page.

**This applies just as much to an item carried forward.** A hearing continued
from an earlier sitting is often best written by starting from that sitting's
page, and that page may predate this rule: Pentucket North's `PDD-26-1` was
carried from 27 October onto 1 December as plain text, nobody was asked for
its record, and `npm run continuances:update` -- which finds a permit by its
`<PermitRecord>` -- never asked whether it had been continued. It had. So
whenever you reuse an earlier page's markup, look for a printed number in it
and wrap it here, and wrap it on the earlier pages too.

Do not try to find
it yourself -- the portal's data service refuses any request without a
Cloudflare `x-turnstile-proof` header, which is not ours to mint. Do not guess
an id, and do not leave the number wrapped when you have not got one: an id
that is wrong links a reader to somebody else's permit. Wrapping it anyway is
safe where the entry is missing, and is worth doing so the link appears the
day somebody adds it.

**Do not quote the portal's record on the page, and do not link its files.**
Each file's address is signed for about an hour and re-minted per page load,
so such a link is dead by the time anyone reads it. Only `/records/<id>` is
stable, and `PermitRecord` is the only thing that should build it.

## 6. Cross-references to other meetings

A document sometimes names another sitting's business without printing it — a
council "Doc." number, "refer ... for further discussion", "continued from",
an applicant or address that turns up on more than one board's agenda. Before
finishing the page, search the rest of the site for it:

```sh
grep -ril "<name, doc number, or subject>" src/routes/calendar/meetings/
```

Where that turns up an item page for the thing being referred to, link the
reference to it with `Router.meetingItem(id, slug)` — wrap the printed words
themselves in the link, the way a shared matter's second agenda line is linked
in §4, rather than adding a sentence of your own explaining the connection.
Where nothing on the site answers it, leave the number or name as printed
rather than guessing at what it points to. See
`natural-resources-and-public-property-committee-2026-09-14/+page.svelte`,
whose "Doc. 41-a" links to the City Council item that referred the matter to
it.

**A hit in a "Documents referred to committee study" table is an index, not
the destination.** Those tables are where a Doc. number is easiest to find,
and they are also the one place that will never be what the reference points
at: the row restates the motion and names the committee, but the sitting where
the motion was actually made is its **Date Sent** column. Follow that date to
the Council's own agenda for the day and link the item there — the report, the
hearing, the departmental update that the motion came out of — not the table.
Doc. 32-k reads "Motion by Vice President Michitson ... risk based assessment
of the city's critical infrastructure", sent to Planning & Development on
7/14/26; the item is `city-council-2026-07-14/force-main-sewer-break-update`,
the Water/Wastewater Director's report on the 42" force main break, whose
minutes carry the motion and the vote. The table's own row then links the same
way, so the index points at the origin too.

The referral's wording and the motion's own wording drift, so grep the subject
rather than the sentence: the clerk's table says "work the Administration ...
initial risk based assessment", the committee's notice "work with the
administration ... an initial risk-based assessment". Two or three distinctive
words ("risk based assessment", "force main") find what a quoted phrase will
not.

### A matter that began in another body

`grep` over `src/routes/` only finds what somebody has already written up, and
most of the record is not. A Council order often arrives after a committee has
worked on it for months -- the Planning and Development Committee, Natural
Resources, a commission -- and the page that says so is a set of minutes nobody
has transcribed. So for any item that is an ordinance, order or study, look for
its origin before finishing, in this order:

1. **Read what the packet says about where it came from.** A department memo or
   mayor's letter will say "discussed during the City Council Planning and
   Development Committee meeting", "at the request of the Conservation
   Commission", "referred on …". That sentence names the body; the matter's
   printed title often does not match the motion that started it (the Water Use
   Restriction Ordinance order began as Docs. 94-B and 1-F, "update the
   standards of Ch. 250 Article VI" and "a water conservation program"). Take
   the body from the document, never from a guess about which board would
   normally own the subject -- water use went through the Planning and
   Development Committee, not the Conservation Commission, whose staff merely
   attended.
2. **Match the "Documents referred to committee" table.** It gives a Doc. number,
   the motion and the committee, and `documents-referred-to-committee-study`
   pages are written up for most sittings; grep the subject words in them to
   find the Doc. number and who got it.
3. **Then find that body's sittings in the data, not just the site:**

   ```sh
   python3 -c "import json;[print(r['date'],r['board'],r['kind'],r['fileUrl']) for r in json.load(open('src/lib/data/meetings.json'))['meetings'] if '<committee>' in (r['board']+(r['fileUrl'] or '')).lower() and r['date']>='<month the motion was filed>']"
   ```

   **Match on the filename too.** The city files committee minutes
   (`planninganddevelopment_33026_minutes.pdf`) under the board `City Council`,
   so a search on board alone misses them; HC Media's recordings of the same
   sitting carry the right board and no text. Fetch the minutes (they are
   scans -- render and read them) and confirm the item was discussed before
   linking anything. A recording alone proves a sitting happened, not what it
   covered.

Where a sitting is found, **link it from the item's page** with
`Router.meeting(id)` -- as a list entry titled the way the minutes title
themselves ("Minutes/Summary of the Planning and Development Committee Meeting,
March 2, 2026"), beside the packet's own documents, one for each sitting that
discussed the matter -- and not as a sentence of your own. The sitting page
exists for any board-and-date in `meetings.json`, written up or not, so the
link is never dead; and where the sitting later gets written up, the same link
reaches it. The same applies backwards: a committee page's "Doc. 94-B" links
to the Council item that referred it, as above. Where no sitting can be found,
say so in your reply rather than linking the nearest plausible one.

### A sitting the document announces

An item that announces another body's sitting -- "Vice President Michitson
wishes to announce a Planning and Development Committee meeting on Monday,
October 19, 2026", a committee report naming the day it next meets, a hearing
continued to a stated date -- names a sitting with a page of its own. **Link
the printed words to it** with `Router.meeting(id)`, where `id` is
`meetingId(board, date)` from `$lib/calendar`: the board slugged, then the
date. Use the board's name as the calendar already spells it (`grep -o
'"board": *"[^"]*"' src/lib/data/meetings.json | sort -u`, and the notices'
boards in `src/lib/data/schedule.json`), not the document's wording, or the id
will name a meeting that does not exist.

Then check the calendar has that sitting -- a directory under
`src/routes/calendar/meetings/`, a record in `meetings.json`, or a notice in
`schedule.json` for that board and date. **If it has none, write a placeholder
page for it**, `src/routes/calendar/meetings/<id>/`, with:

- `announced.ts`, which is what puts the sitting on the calendar:

  ```ts
  import type { Announcement } from "$lib/calendar"

  export const announced: Announcement = {
    board: "Planning and Development Committee",
    date: "2026-10-19",
    time: "6:00 PM", // only where the announcing document states one
    meeting: "<the meeting you are transcribing>",
    item: "<the item page carrying the announcement>", // omit if it has none
    title: "Announced at the City Council meeting of October 6, 2026",
  }
  ```

  The directory must be named the id the board and date resolve to; the build
  fails otherwise.

- `+page.svelte` holding whatever the announcing document says the sitting
  is about -- the topics a chairperson's letter lists, transcribed verbatim
  under the same rules as any other page -- or, where it says nothing, a single
  `<p>` stating that no agenda has been published yet. Nothing of your own
  beyond that line.

  **Those topics are referred matters, so run the search at the top of §6 on
  each one before calling the placeholder done.** A committee meets on
  business some other sitting sent it, which is what a chairperson's letter is
  listing; a placeholder that quotes the Doc. number and stops leaves the
  reader the one question the page exists to answer. This is the whole of the
  page's content, not an aside in it, so it is the least excusable place to
  skip the step.

- `+page.ts` returning `{ details: … }` (§3) where the announcement states the
  hour, room or remote link.

Write the placeholder even where the calendar already has the sitting from a
notice alone: a notice drops off the calendar once its day passes, and a
written page whose sitting is gone fails the build. An `announced.ts` keeps it.
`planning-and-development-committee-2026-10-19/` is the worked example,
announced from `city-council-2026-10-06/planning-development-committee-meeting/`.

### A project the item advances

The site is moving from the city's mechanics -- a sitting, its agenda, the
items on it -- to the undertakings those items are steps in. A meeting page
should say which projects the sitting advances; the project page says what
has happened to each of them, in order. So for every item, ask whether it
starts or advances something that runs across more than one sitting: an
election, a study the Council has ordered, a building, a zoning change worked
through committee. The §6 search is usually what answers it -- a matter that
began in another body is already a project in all but name.

Projects are registered in `PROJECTS` in `src/lib/projects.ts`, each with a
`kind` (`election`, `initiative`) that the bar's Projects menu groups them by,
and a timeline of `ItemEntry`s naming the item pages that are its steps.

- **Where the item advances a project that exists**, add an `ItemEntry` for it
  -- the item's meeting id and directory, its board and agenda number, and a
  `title` naming the step it is in the project ("Determine scope and outcomes"),
  not the agenda's name for the item -- and write the agenda's line for it with
  `agendaHref(MEETING, item)` instead of `Router.meetingItem`. The line then
  opens the project on that step, ringed, and the step links to the item page.
- **Where it starts one**, or advances one that earlier sittings already have
  pages for, register the project with every step the site has, and write its
  page at `src/routes/projects/<slug>/` (`infrastructure-risk-assessment` is
  the plain worked example: the motion that started it, quoted, and
  `ProjectTimeline`; `2026-state-election` is the elaborate one). A matter
  touched once and done -- a proclamation, a liquor licence, a pole location --
  is not a project. Where you are unsure, say so in your report rather than
  registering one.
- **A matter at its third sitting is a project**, whatever kind of matter it
  is. Count the sittings that took it up, including those with no page here
  (they become `DateEntry`s read off a later agenda's "Continued from …"), and
  at three register it without asking. A licence's "Status of Business" called
  back again and again is as much a matter spanning sittings as an ordinance
  is; `klin-thai-status-of-business` is the worked example.

**One case cannot be decided here at all.** A permit at its first hearing may
equally be heard and decided that evening, so asking whether it runs across
more than one sitting puts the question at the one moment there is nothing to
answer it with. A continuance is the first evidence, and
`npm run continuances:update` is where the promotion happens --
[record-continuance.md](record-continuance.md) carries it. So for a permit's
first sitting, write the item page and leave the project alone; do not guess
that a hearing will be continued because permits often are. Where earlier
sittings already have pages for the same permit, the matter has already proved
it spans, and the ordinary rule above applies.

A step needs an item page, so a notice with a single item still gets one: the
meeting page carries the line and the item page the item's text. See
`planning-and-development-committee-2026-10-19/`, whose one item, Doc. 32-k, is
its own page, and whose line reads "Determine scope and outcomes of infrastructure risk
assessment" because the notice prints the whole motion where a name would go --
the one place a label of ours stands in for the city's.

### A matter heard, continued, and objected to

A public hearing is often continued from sitting to sitting, and the public
writes to the Council about it in between. Where the item is a hearing on a
petition, an ordinance or a permit, and correspondence is attached to it, write
the page in the paired form the 27 October 2026 pages use
(`city-council-2026-10-27/pentucket-north-planned-development-district/`,
`city-council-2026-10-27/battery-energy-storage-systems-ordinance/`, and the
special permit `city-council-2026-10-20/marshland-st-special-permit/`).

- **The substance is a `record.ts` beside the page**, exporting `CONCERNS` and
  `HEARING`. Each concern pairs the words of those who raised it (`raised`)
  with the words that answer it (`answered`), each a `Passage` naming who said
  it and when, the file it is in (`Router.excerpt`), and the quoted paragraphs.
  Quotes are verbatim and never split one paragraph across two entries.
- **The answer is whoever answers.** An applicant's letter, a department's
  comment, a Planning Board recommendation, or an ordinance's own section
  (cite the section number in `source`). Quote only the sentence that answers
  the concern, not the whole letter; the full documents stay linked.
- **Where nothing in the packet answers a concern, leave `answered` empty and
  write a `note` in our voice saying so.** Do not invent an answer, and do not
  borrow one from a different concern. A note is the one place a sentence of
  ours belongs on a page, and it states what the packet holds and no more.
- **The `HEARING` timeline** lists the vote that referred or set the hearing
  and one line per continuance, each with its count as the clerk attests it,
  then the sitting the page is from. A sitting with a link to its item page
  carries `href`.
- **Drop the prose the pairs replace.** A letter quoted line by line is not
  also transcribed in full in the left column; the links at the foot are where
  the whole letter lives. The ordinance text stays where it is the thing being
  decided.
- **Where the matter spans sittings**, it is also a project (§6): register it
  with an `ItemEntry` for each sitting's item, the dates its documents set as
  `DateEntry`s, and `kind: "initiative"` unless the matter is an election. The
  page's agenda line is written with `agendaHref`. For a permit whose first
  hearing this is, leave that to `continuances:update` -- see §6, and
  `src/routes/projects/marshland-st-special-permit/` for the shape it takes.

## 7. Background the document does not carry

Some items are a single true sentence that answers nothing. "Mayor Barrett
wishes to introduce Alison Gulubicki, Economic Development Director" is the
whole of what the city published about that item, and a reader finishes it
still asking the obvious question -- who is she, and why now. The answer was
public the whole time: the post had been vacant about a year, the job had been
split in two, and the appointee ran the nonprofit behind Harbor Place. None of
that is in a city document the calendar carries.

Where that is true, the page can carry a short **background panel**:
`$lib/BackgroundNote.svelte`, rendered inside the item's own page after the
transcription and above the `<hr />` and the document links. It is a tinted
`<aside>`, deliberately not the amber the layout gives highlights, so it cannot
be mistaken for the city's words. See
`city-council-2026-10-20/introduce-economic-development-director`.

**This is the one place on the site that is neither quotation nor arrangement,
so the sentences that ship are written by a person, not by you.** Your job is
the research and a bulleted digest of it, left inside the component for the
site owner to write over in place. Say plainly in your report (§14) that the
panel is notes rather than finished copy. Never commit a panel of your own
prose as though it were the page.

### When it earns its place

Rare. Most items need nothing: an order, a pole petition, a licence renewal
and a hearing all say what they are. Add a panel only where both hold:

- A reader would finish the item still asking an obvious question about it --
  typically a one-line communication, an introduction, an appointment or a
  resignation, where the city prints the fact and not the reason.
- The answer is public and checkable. No motives, no inference from silence,
  nothing you cannot link.

### Where to look, in that order

1. **This site's own record.** `grep -ril` across
   `src/routes/calendar/meetings/` as in §6. The city often records the fact
   somewhere without explaining it -- a Retirement Board new-member enrolment
   is what a new hire generates, and a salary line left unspent is what a
   vacancy looks like.
2. **The city's own publications outside the agendas.** The budget book
   (link into it at the page with `Router.pdfPage(book.budget, <page>)`, never
   transcribe it -- the budget is already part of this site); HR job postings
   under `haverhillma.gov/media/`; the ordinance code at `ecode360.com`, whose
   amendment notes date every change and will tell you whether the Council
   ever voted on a thing at all.
3. **Local reporting**, WHAV above all (`whav.net`), which covers the Council
   and the Mayor's office as a beat and quotes both directly.

`WebFetch` gets a 403 from WHAV and from ecode360; `curl` with a browser
`User-Agent` works. Council agendas on the city's CDN are mostly scans with no
text layer, so `pdftotext` returns a byte a page -- render the index pages with
`pdftoppm -png -r 100 -f 1 -l 6` and read them, the same as §1.

### What goes in it

Three or four facts, each the kind that changes how the item reads, and each
carrying the link it came off. Prefer linking a fact in the sentence that
states it; `sources` is an optional prop for a footed list where the prose
reads better unbroken. A panel with no links at all is a panel making claims a
reader has to take on faith.

**Link, do not retell.** The first draft of the Gulubicki panel ran four
paragraphs and amounted to a summary of the two articles it cited -- the
mayor's quotes in full, the appointee's whole resume, the salary range, the
duties. The sources are one click away, so restating them at length helps
nobody and quietly turns a quotation-and-arrangement site into a second-hand
news page. The shipped version is two sentences.

Report what you found even when you decide against a panel, and say where the
answer was not in the record: on that item the split of the job turned out to
be in no agenda item at all, because the code lets the Mayor organise the
department without a Council vote.

## 8. Excerpts, where there is a packet

An item resting on a letter or a plan can link to just those pages rather than a
packet running to hundreds. Cut them out of the cached PDF:

```sh
pdfseparate -f 7 -l 7 <cached.pdf> excerpts/<meeting id>/<item slug>.pdf
```

Link with `Router.excerpt(id, slug)`. Where the pages behind one item are
several documents — a transmittal letter, the department's letter, the order —
cut along those seams into
`excerpts/<meeting id>/<item slug>/<document slug>.pdf` and reach them
with `Router.excerpt(id, "<item slug>/<document slug>")`; `pdfseparate` writes
one file per page, so stitch a multi-page document back with `pdfunite`. Keep
the link to the full document as well — the city's complete file stays the
record.

**Every excerpt is rendered and looked at before it is uploaded. Not the ones
that look like they might be sideways — every one.** This is a step of cutting
an excerpt, the same as `pdfseparate` is, and it is the step that gets skipped,
because a wide sheet scanned sideways is invisible in `pdfinfo` (the page is
still 612 x 792 with `Page rot: 0`; it is the scan inside it that is turned)
and invisible in `pdftotext` (a scan has no text layer to come out crooked).
The only thing that shows it is the image:

```sh
pdftoppm -r 100 -png excerpts/<meeting id>/<item slug>/<doc>.pdf /tmp/check
```

Read every `/tmp/check-*.png` with the Read tool. A chart, a plan, a budget
table — anything the city printed landscape — is likely to be lying on its
side, and cutting it out of the packet does not fix that; it just makes a
smaller sideways PDF. Do not publish one un-rotated on the assumption a reader
will tilt their head.

Poppler cannot turn a page and `qpdf` is not installed here;
`pip install --user pypdf` and set the rotation, which costs nothing in quality
because it only writes `/Rotate` into the page and leaves the scan alone:

```python
from pypdf import PdfReader, PdfWriter

reader, writer = PdfReader(path), PdfWriter()
for page in reader.pages:
    page.rotate(90)  # clockwise; 270 for a sheet lying the other way
    writer.add_page(page)
writer.write(open(path, "wb"))
```

Then render and read it again — 90 and 270 are easy to swap, and a page turned
the wrong way is no more readable than one left alone. Which way to turn is
read off the render: find the table's own first column or the letter's
signature, and ask where it would be if the sheet were upright. A heading
running up the left edge, with the letters' tops pointing left, has been turned
anticlockwise and wants `rotate(90)`; running down the right edge, `rotate(270)`.

**Check the page numbers too, for pages the city never scanned.** Reading each
render, look at the number a document prints on its own pages (a footer, a
header) and confirm the run is unbroken. A packet is sometimes scanned from a
double-sided original with only one side of each sheet captured, so a plan's
excerpt reads 1, 3, 5, 7 … and every even page is absent. Nothing in the
file says so: `pdfinfo` reports a clean 20-page PDF, and cutting the excerpt
faithfully reproduces the gap, which is how the Housing Production Plan draft
of September 11, 2025 (`city-council-2026-01-13/housing-production-plan/
draft-plan.pdf`) went out with eighteen of its thirty-seven pages missing and
nobody the wiser until a reader asked for page 8. The same applies to a letter
whose "page 2 of 3" is not in the packet, a table that breaks off mid-row, and
a numbered attachment list skipping a number. Before cutting, compare the
printed numbers against the cut's page count; where the packet is the gap,
cut what is there and do not pad it. Then **search for the complete document**:
the body that wrote it (the Merrimack Valley Planning Commission for a housing
plan), the city's own media library and the page the item came from usually
carry the whole file. Confirm which document it is -- same title, date and
edition, and the missing numbers present -- and not a later or earlier version
of it; a final plan is not the complete draft. **Keep the incomplete excerpt
linked, for transparency**, and put this on the same list line, after the link,
with "here" linking to the other file as an outbound link:

> Note: Agenda packet provided incomplete document, full version can be found
> here.

Where what you found is a different edition of the same document -- the adopted
plan where the packet carries a draft -- say what it is instead of calling it
the full version: "the adopted plan can be found here". Where nothing can be
found, leave the note off. **Say so in your report (§14)** either way: name the
document, the item, the numbers that are present and the ones that are not,
that the city's file is the one lacking them rather than the cut, and where the
other file is or that none was found.

**Then upload them. An excerpt is not published by committing it**, because
`excerpts/` is gitignored: the store is a Google Cloud Storage bucket, the
bucket is the only copy, and the site links straight into it.

```sh
npm run excerpts:upload
```

This is the one part of a write-up that the usual checks cannot catch. A page
linking an excerpt nobody uploaded passes `npm run check`, `npm run lint` and
`npm run build`, deploys green, and 404s for the reader — the link is an
absolute URL into somebody else's host as far as the build is concerned, so
there is nothing for it to resolve or miss. `infra/README.md` has the rest.

## 9. A document that is a table

Some of what the city attaches is not prose with a table in it — it _is_ a
table: the Auditor's monthly revenue and expense reports, a fee schedule, a
list of bills. **Those tables are transcribed onto the item's page, in full,
the same as an ordinance's text is.** The excerpt link stays underneath, but a
link to a scanned PDF is not a transcription: a reader cannot search it, a
screen reader cannot read it, and no figure in it can be linked to or quoted.
The page is the write-up; a page whose whole write-up is three links to
scans has not been written up.

- **Every row, every column, in the document's own order.** Not the rows that
  seem interesting, not a summary of them, and not the totals alone. A hundred
  rows of department appropriations is a hundred `<tr>`s.
- **Semantic markup, and nothing more**: `<caption>`, `<thead>` with
  `<th scope="col">`, a `<tbody>` per group the document rules off, and
  `<th scope="row">` on a total row. Column widths and scrolling are handled
  site-wide in `src/routes/layout.css`; a page does not style its own table.
- **Return `wide: true`** from the item's `+page.ts` where the table runs to
  more than three or four columns — the same knob a budget section uses, and
  for the same reason.
- **What is a drawing is not transcribed.** These reports carry a "Trendline"
  column of sparklines and a column of Harvey balls beside each percentage;
  there is nothing in either to copy, and the figure beside them already says
  it. Leave the column out rather than inventing words for a picture.
- **Cells keep what the document prints**, including its accounting notation:
  a deficit in parentheses stays `$(110,390,272)`, a zero printed as a dash
  stays `$-`, and a cell the report leaves blank stays empty. The city's own
  slips stay too — "Motor Vehcile Excise" and "Fines & Forefits" are in the
  Auditor's report exactly so.
- **Where a caption has to be ours, keep it to a handle.** Use the document's
  own heading over a table where it prints one ("Year to Year Comparison",
  "Collections as a Percent of Budget"); where it prints none, name what the
  block is and stop.

`city-council-2026-09-22/revenue-and-expense-reports/` is the worked example:
five tables, the two reports' own headings as `<h2>`s, and the scans still
linked at the foot.

## 10. An order that replaces text already on the books

An order that amends, repeals or replaces something the city already has in
force -- an article of the Code, a policy, a fee schedule, a set of
regulations -- says almost nothing on the agenda line: "repeal and replace
Chapter 250, Article VI ... in its entirety, with the following revised
ordinance". The packet then attaches both, and a reader who wants to know what
the Council is actually voting on has to hold seven scanned pages against five
and find the changed words by eye. Nobody does that. **Transcribe the change
and draw it as a diff, always -- and link a strike-through above it.** A diff
is drawn even where the packet carries its own marked-up copy: the city's
strike-through is a scan, and the diff is what a reader can search, read on a
phone and skim for the handful of paragraphs that move.

Everything is drawn from one shape, a **redline** (`$lib/redline.ts`): the
text as paragraphs, each a run of kept words, `{ struck }` words and
`{ added }` words, in the order a marked-up copy sets them down. How you get
one depends on the packet:

- **The packet has a marked-up copy** ("the deletions struck through and the
  additions in italic"): transcribe it mark for mark into a `Redline`. Nothing
  is derived; both versions are read back out of the marks. The diff's
  "View strike-through" links to that excerpt, `external: true`.
  `city-council-2026-09-22/recreational-motorized-vehicles-ordinance/ordinance.ts`
  is the worked example.
- **It has only the two versions** -- an order that repeals and replaces "in
  its entirety", with the current text attached "for reference": transcribe
  both and pair them, then `fromComparison` writes the redline out of a word
  diff. The strike-through is then generated: an item subpage
  `<item>/strike-through/` rendering `$lib/StrikeThrough.svelte`, linked with
  `Router.strikeThrough(...)`, saying in one line that it is generated rather
  than the city's. `city-council-2026-09-22/water-use-restriction-ordinance/`
  is the worked example.

**Not every amended text is prose.** The snow plowing order amends a
four-column rate schedule, and flattening a row of it to a paragraph --
"7,001 to 9,000 lbs. GVWR $91 $5 $96" -- loses which column each figure sits
in, which is the whole of what the schedule says. A table is the second shape
a diff is drawn from (`TableLine` in `$lib/diff.ts`): a line is a group's own
heading or a labelled row, and a cell is either a value the order leaves
alone or `{ was, now }`. A row is then a line of the diff exactly as a
paragraph is. `city-council-2026-10-20/snow-plowing-rates/rates.ts` is the
worked example, and it is both shapes at once: the schedule as a table, the
seven conditions printed under it as a redline.

`$lib/Diff.svelte` draws every one of them -- it is the only component that
draws a diff here, and a new kind of amendment is a new part shape in it
rather than a drawing of its own. The document is `parts`, in the order it
prints: `{ kind: "text", redline }`, `{ kind: "table", caption, columns,
lines }`, or both, which is one box, since a reader should not have to learn
two boxes to read one order. GitHub's file header names the text and carries
the `+`/`−` counts, a Split/Unified switch (split by default, unified on a
phone, the reader's choice remembered across every diff on the site),
"Expand all", and the strike-through link; then each paragraph or row a line,
red and minus for today's, green and plus for the amended, the moved words or
figures highlighted darker; unchanged stretches of text folded behind `@@`
rows that open in place. It sits under an `<h2>` naming the article, ahead of
the packet's links: the diff is what a reader came for, and the scans are its
sources. The item's `+page.ts` returns `wide: true`, since the split view
halves the width of each side. Where the strike-through is generated, the
button says so -- "View strike-through (generated)" -- so nobody takes it for
the city's own copy.

Where the two versions have to be paired, the transcription has to carry the
**pairing**: which provision of the old text answers which of the new. That
cannot be derived -- an order that replaces an article in its entirety
renumbers most of what it keeps, so § 250-25 becoming § 250-25.1 is invisible
to any matching on numbers -- so the data file gives every provision a `key`
and the two sides meet on it. A provision only one version has simply has one
side. Each version keeps its **own** number, title and lettering.

The one judgement to make by hand there is `rewritten`: two different
sentences about the same subject rather than one sentence with words changed.
A word diff of a rewritten provision marks nearly every word, which tells a
reader nothing, so those are struck whole and added whole instead -- a removed
line and an added line with no word highlights. Pin the judgement in a spec
against `similarity()`, so a transcription corrected later cannot quietly
leave a rewrite drawn as an amendment.

Where the marked-up copy's marks contradict themselves -- a section printed
plain that the copy's own renumbering shows must be new -- follow the
evidence, say so in the data file's comment, and pin it in a spec, so the
reading is stated rather than buried.

Labels are the city's words or none. Where the two versions letter a list
differently and no shared label exists that either document actually prints,
leave the row unlabelled and let each side carry its own numbering in its own
text -- a handle invented to span them would be my words sitting in the
record's typeface, which §12 bars.

## 11. Highlights

A sitting can have a few items a reader should see before the agenda's full
outline, and deciding which is part of writing the sitting up. The layout draws
a "Highlights" section above the agenda from `details.highlights` in the
meeting page's `+page.ts` (`Highlight` in `src/lib/calendar.ts`); leave it out
when nothing qualifies, which is the usual case for most boards.

A highlight is **data, not prose**: an item (its directory name, its title as
its own page gives it, and its agenda number) and one or more `reasons`. The
section draws the title alone, linked -- the item's own page is where the
evidence is set out, in the record's own words -- so write no sentence of your
own anywhere, and do not call anything a highlight on a hunch. `reasons` is
written down all the same: it is what makes the choice checkable against the
documents by whoever reads the source later. Each must be backed by a test
below, and the evidence it names must be something you actually read.

The tests so far -- there will be more, and each is a new `kind` in
`HighlightReason`:

- **`discussed-before`** -- the matter was discussed at length at an earlier
  sitting, which makes the sitting taking it up now likely to matter. §6's
  "A matter that began in another body" is how you find those sittings; the
  same ones you link from the item's page are the ones listed here. "At length"
  is a judgement made from the minutes you read there: the item has its own
  section with a recorded discussion (questions, positions, amendments agreed,
  a vote), not a bare mention, a referral, or a line in a list. A matter only
  referred to a committee and never taken up is not highlighted. List only the
  sittings where that was true, with the label the minutes title themselves by.

- **`opposition-on-record`** -- somebody the matter would affect has written
  to the Council against it, and the letter is in a packet. A hearing the
  neighbourhood has already objected to in writing is one a reader has reason
  to see coming, and the objection is often the only word in the record that
  is not the applicant's or a department's. The letter has to say it opposes:
  a question, a request to be notified, or a department's review is not
  opposition. Cite the letter and nothing beyond it -- a single writer
  reporting that a street is against a project is evidence of the letter, not
  of the street. Each
  entry is the sitting whose packet carries the letter, the excerpt committed
  for it, and the writer and date as the document signs itself; the packet is
  often an earlier sitting's, where a hearing has been continued.

- **`appropriation`** -- the item asks the Council to commit a sum of money
  to an undertaking the site follows as a project. The two tests above are
  about an item people will turn up to speak on; a borrowing order for a
  school roof draws no letters and no crowd, and is still among the largest
  things the Council does that evening. The test is both halves together: a
  sum the item itself states, and a project in `src/lib/projects.ts` that the
  item is an entry on -- an appropriation for something the site does not
  follow is not highlighted, and a project step that asks for no money is not
  either. Cite the project's slug and the figure as the order prints it.

**An item stamped "File 10 Days" is never a highlight**, whatever test it
meets. The Council places it on file that evening and votes on it at a later
sitting, so highlighting it tells a reader to expect business that will not
happen. The Golden Hill roof bonds of 20 October 2026 met the `appropriation`
test and were filed without discussion. Highlight the item at the sitting that
takes it up, usually under "Unfinished Business", where its page records the
earlier filing after "IN CITY COUNCIL:". `file-ten-days.spec.ts` fails on a
stamped item that is highlighted.

Because `discussed-before` depends on the earlier minutes, do the §6 search for
every ordinance, order and study on the agenda before deciding, not only for
items you would have looked up anyway. Where the earlier minutes cannot be
found or read, say so in your report rather than highlighting on a guess.
Correspondence for `opposition-on-record` is in the packet you already read, so
there is nothing extra to fetch -- but read the letters, since a packet's
correspondence is as often a department's review or an abutter's question as
an objection.

## 12. The rules that bite

- **Transcribe verbatim.** Do not paraphrase, summarise, correct, or tidy. The
  city's spelling, punctuation and slips stay as printed — "dover use" for Dover
  Amendment, a stray hyphen, a missing full stop. The words on the page are the
  city's; the arrangement is ours.
- **Look for pages the packet is missing.** An excerpt whose printed page
  numbers skip (1, 3, 5 …), or whose document breaks off, was scanned
  incomplete by the city; §8. Search for the full version, link it beside the
  incomplete one with the note §8 gives, and report it.
- **Write no prose of your own.** A heading the city prints with nothing under
  it stays empty. Do not write "None scheduled" unless the document says it.
  The one exception is a background panel (§7), and even there the sentences
  that ship are the site owner's -- you leave sourced notes, not copy.
- **Do not restate the dataset.** Title, board, date, kind and the links to the
  city come from `meetings.json` through the layout.
- **Read what you paste.** A PDF can be copied out of, and markup pasted without
  being read is somebody else's script tag in the build.
- **A table gets transcribed, not linked.** A page whose write-up is a list of
  links to scans is not a write-up; §9.
- **Resolve every Doc. number and referral before finishing.** A "Doc. 32-k"
  with no link is a reference the reader cannot follow and the one thing they
  came to the page for; §6. The answer is on the site more often than not, and
  where it is not, say so in your reply rather than leaving it silently open.
- **Render every excerpt and look at it before uploading it.** A sideways scan
  cut out of a packet is still sideways, and nothing but the image will tell
  you; §8 has the render and the rotation snippet.
- **Upload the excerpts.** `excerpts/` is gitignored and served from a bucket,
  so committing a page that links one publishes a 404: `npm run excerpts:upload`
  is as much a part of finishing as the commit is; §8.
- **Commit before you report.** The write-up is not finished until it is
  committed to `main` (§14). A refresh leaves data changes in the tree
  (`meetings.json`, `reviews.json`, `schedule.json`, `data/weather/`); commit
  those too, in a commit of their own apart from the meeting's files, so the
  write-up's commit holds only the write-up. Leave nothing modified behind, and
  say in your report that you committed, with the hashes.

## 13. Check it

```sh
npx prettier --write src/routes/calendar/meetings/<meeting id>/
npm run check
npm run lint
npm run build
npm run test:unit -- --run --project=server
```

If you cut any excerpt, publish it too — it is not in the commit:

```sh
npm run excerpts:upload
```

Prettier's config here is non-default and `npm run lint` enforces it: no
semicolons, double quotes, two-space indent, trailing commas, 100 columns.
`npm run lint` also runs the glossary check, which fails when a page uses a term
the budget book defines without linking it. The build is what proves the new
routes prerender — check `build/calendar/meetings/<meeting id>/` holds one file
per item page.

## 14. Commit, and report

Commit directly to `main`, in the repo's voice: what changed and **why**, not a
list of files. Do not push, and do not open a pull request.

Then tell the user, briefly: which pages you created, which items you highlighted
and on what evidence (§11), any judgement call you
made about slugs or about what did not get its own page, anything the document
states that you could not read, any document whose pages are missing from
the city's own file (§8), and the result of the checks.
