/**
 * What an issue guide's "what's changed" card says to the reader in front of
 * it, from what their browser remembers of their last visit.
 *
 * Feedback was that the page history was hard to find: it is one word,
 * "History", in the byline. So a reader returning after an update is told
 * which version they last read and handed the changes since; one with nothing
 * remembered -- a first visit, a new browser, storage refused -- is pointed at
 * the most recent update instead.
 *
 * **`before` survives the visit that shows it.** Remembering only the latest
 * version a reader has loaded would tell them what changed exactly once: the
 * moment they opened the changes and came back, the page would think they were
 * current and the card would forget what it had said. So a visit to a new
 * version records the version they had before it as well, and both stand until
 * the guide is updated again. A dismissal is recorded against the version it
 * was made on, and so lapses on the next update by itself.
 *
 * `localStorage` rather than a cookie: nothing on the server could read one --
 * the site is static files -- and a cookie would be sent with every request for
 * nothing. Pure functions here so they test without a browser; the component
 * does the reading and writing.
 */

/** What the browser keeps, per guide. Version ids are the version's date. */
export interface Seen {
  /** The newest version this reader has loaded the guide at. */
  latest: string
  /** The newest version they had loaded before that, if any. */
  before: string | null
  /** A version the card was closed on; hidden until a newer one exists. */
  dismissed: string | null
}

/** Newest first, as `versionList` gives them. */
export type Versions = { id: string; date: string }[]

export type Notice =
  { kind: "since"; date: string; version: string } | { kind: "latest"; version: string } | null

/** Whatever was stored, if it is the shape this module wrote; else nothing. */
export function parseSeen(raw: string | null): Seen | null {
  if (!raw) return null
  try {
    const v = JSON.parse(raw)
    if (typeof v?.latest !== "string") return null
    return {
      latest: v.latest,
      before: typeof v.before === "string" ? v.before : null,
      dismissed: typeof v.dismissed === "string" ? v.dismissed : null,
    }
  } catch {
    return null
  }
}

/**
 * The record after this visit. Unchanged when the reader has been here at this
 * version (or, from a stale cached page, a later one) before.
 */
export function visit(stored: Seen | null, latest: string): Seen {
  if (!stored) return { latest, before: null, dismissed: null }
  if (stored.latest >= latest) return stored
  return { latest, before: stored.latest, dismissed: null }
}

/**
 * The card for a reader with this record, or null when they closed it on this
 * version.
 *
 * "What's changed" since an older version links the first version after it:
 * each version's page shows what it changed from the one before, so a reader
 * two updates behind starts there and steps forward with its own menu rather
 * than landing on the newest and missing the update between.
 */
export function noticeFor(seen: Seen, versions: Versions): Notice {
  const latest = versions[0]
  if (!latest || seen.dismissed === latest.id) return null
  if (seen.before) {
    const next = versions.filter((v) => v.id > seen.before!).at(-1)
    if (next) {
      const read = versions.find((v) => v.id === seen.before)
      return { kind: "since", date: read?.date ?? seen.before, version: next.id }
    }
  }
  return { kind: "latest", version: latest.id }
}

export const storageKey = (issue: string) => `issue-last-read:${issue}`
