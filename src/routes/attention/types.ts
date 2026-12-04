/**
 * What `scripts/lib/attention.mjs` hands the page. Written out here because the
 * scripts are plain JavaScript whose inferred types are too loose to draw from.
 */
export type AttentionRecord = {
  key: string
  date: string | null
  board: string
  title: string
  kind: string | null
  filename: string
  filenameDate: string | null
  dateSource: string | null
  url: string | null
  pageUrl: string | null
}

export type AttentionGroup = {
  key: string
  title: string
  note: string
  /** Keys of `RECORD_ANSWERS`, in the order the page draws them. */
  answers: ("date-right" | "set-date" | "settle" | "drop" | "promote")[]
  records: AttentionRecord[]
}

export type AttentionLead = {
  slug: string
  id: string
  url: string
  title: string
  date: string | null
  source: string
  publisher?: string
  excerpt?: string | null
  note?: string
}

export type AttentionSource = {
  slug: string
  id: string
  url: string
  status: "changed" | "gone" | "unreachable"
  changed?: string
  error?: string
  /** How many sentences went and arrived; the sentences are on the source's own diff page. */
  diff: { removed: number; added: number } | null
}

/** A permit on a sitting still to come, waiting to be checked for a continuance. */
export type AttentionPermit = {
  /** `<number>@<meeting id>`, what an answer is filed under. */
  key: string
  number: string
  meeting: string
  item: string
  /** The sitting's date. */
  date: string
  /** False where the page prints the number without `<PermitRecord>`. */
  wrapped: boolean
  /** The record's page, or null where its id is not yet known. */
  url: string | null
  /** The property's page, noted while the record has not appeared. */
  location: string | null
}

/** A continuance a person has recorded and Claude Code has not yet written up. */
export type AttentionContinuance = {
  key: string
  number: string
  meeting: string
  item: string
  url: string
  date: string
  file: string | null
  recorded: string
}
