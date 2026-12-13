import type { PageLoad } from "./$types"

/**
 * The agenda's phrase cut to the matter, the way the October sittings' items
 * are: "Dr. Grannemann: Report on Financial Literacy Conference" is who is
 * bringing it and what it is; the report is what it is about.
 *
 * Two documents sit behind the line, both posted beside the portfolio and
 * both stamped "SC 12.10.26 - 4 (A)": Dr. Grannemann's own one-page notes from
 * the conference, transcribed here in full, and a Boston Globe editorial of 6
 * December. **The editorial is linked and not transcribed.** It is the
 * Globe's copyrighted writing rather than the city's, and republishing a
 * newspaper's whole editorial is not what quoting the city's record licenses;
 * the district's own copy stays one click away. The notes' second page is
 * blank but for the file's footer, and so is not transcribed either.
 */
export const load: PageLoad = () => ({
  item: { title: "Report on Financial Literacy Conference" },
})
