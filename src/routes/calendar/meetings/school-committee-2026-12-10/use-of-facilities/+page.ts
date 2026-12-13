import type { PageLoad } from "./$types"

/**
 * The agenda's own phrase, as on the October sittings' pages: "as indicated
 * in the agenda material" names the material rather than the matter, so the
 * title stops at the matter.
 *
 * The portfolio carries the Facilities Department's one-page summary of the
 * two requests and the fees for each, then the two forms they rest on -- the
 * Boston Church of Christ's for the High School auditorium and the Haverhill
 * Hammers' for the Pentucket Lake gym. One page for all of it, the way the
 * October sittings' forms share one: they are one item the Committee votes on.
 *
 * Each form is transcribed field by field, fee table included, with the scan
 * linked beneath. Two fields are not here, as on the October pages: the
 * representative's phone number and email address -- a named individual's
 * contact details are not the organisation's business with the district. The
 * Hammers' handwritten address is not here either: it cannot be read with
 * confidence, and is left to the scan rather than guessed at. The representative's
 * name on that form is written in a hand the summary page types as "Joe
 * DelGrasso", and that is how it is given.
 *
 * Signatures are drawings; a row carrying one gives the printed name beside
 * it where the form has one, and nothing otherwise. The church's form is
 * marked "PAGE 1 OF 2" in its footer and the portfolio carries only that
 * page: the second is not in the city's file, so the excerpt cannot carry it
 * either. "Pen Lake" -- Pentucket Lake -- is written by hand above the
 * Hammers' form, and is kept as written; so is the form's "Wresting
 * Scrimmage".
 */
export const load: PageLoad = () => ({
  item: { title: "Use of Facilities" },
})
