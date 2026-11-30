import { dev } from "$app/environment"
import { error } from "@sveltejs/kit"
import { fromTexts } from "$lib/redline"
import type { PageServerLoad } from "./$types"

/**
 * The whole of what changed on one cited page, for the attention page's
 * "View full diff". The list there can show only a line or two of a change,
 * which is rarely enough to say whether it is the story that moved or the
 * furniture round it; this draws every sentence either version printed, the
 * unchanged ones folded, in the same box an amended ordinance is drawn in.
 *
 * Dev-only for the reasons in `../../+layout.server.ts`, and the script
 * imported inside the load for the reason in `../../+page.server.ts`.
 */
export const load: PageServerLoad = async ({ params }) => {
  if (!dev) error(404, "Not found")
  const [{ sourceVersions }, { watchedIssues }] = await Promise.all([
    import("../../../../../scripts/lib/source-hashes.mjs"),
    import("../../../../../scripts/lib/issue-watch.mjs"),
  ])
  const source = sourceVersions(watchedIssues(), params.id)
  if (!source) error(404, `No cited source ${params.id}`)
  return {
    source: {
      slug: source.slug as string,
      id: source.id as string,
      url: source.url as string,
      status: source.status as string,
      since: (source.since as string | undefined) ?? null,
      changed: (source.changed as string | undefined) ?? null,
    },
    redline: source.before && source.after ? fromTexts(source.before, source.after) : null,
    missing: !source.before ? "earlier" : !source.after ? "current" : null,
  }
}
