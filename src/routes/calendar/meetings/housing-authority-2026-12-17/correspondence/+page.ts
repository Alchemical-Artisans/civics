import type { PageLoad } from "./$types"

// Item 15, the agenda's own heading. It is the one line on this notice with
// anything printed under it -- the two pieces of correspondence -- so it is
// the one item with a page of its own.
export const load: PageLoad = () => ({ item: { title: "Correspondence" } })
