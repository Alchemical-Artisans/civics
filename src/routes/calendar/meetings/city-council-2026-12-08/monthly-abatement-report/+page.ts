import type { PageLoad } from "./$types"

/** `wide` for the report's thirteen columns, as on October's. */
export const load: PageLoad = () => ({
  item: { title: "Monthly Abatement Report, November" },
  wide: true,
})
