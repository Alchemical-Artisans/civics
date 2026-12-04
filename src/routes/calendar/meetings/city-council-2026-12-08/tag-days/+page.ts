import type { PageLoad } from "./$types"

/**
 * The agenda's own heading for the bucket, as on earlier sittings' tag days.
 * The application's own number is wrapped for its permit record, which has no
 * entry in `permits.json` yet.
 */
export const load: PageLoad = () => ({
  item: { title: "Tag Days" },
})
