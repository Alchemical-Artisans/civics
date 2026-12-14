import { expect, test } from "@playwright/test"
import { easternDate, monthKey, weekOf } from "../../../lib/calendar"

const TODAY = easternDate()
const MONTH = `/calendar/${monthKey(TODAY).replace("-", "/")}`
const WEEK = `/calendar/week/${weekOf(TODAY)[0]}`

test.describe("week view", () => {
  test("the front page's week links to the week", async ({ page }) => {
    await page.goto("/")
    await page.locator(`a[href$="${WEEK}"]`).click()
    await expect(page).toHaveURL(new RegExp(`${WEEK}$`))
  })

  // There is no page for a single day any more: a date is plain text
  // everywhere the calendar draws one, so nothing should still link to one.
  test("nothing links to a day page", async ({ page }) => {
    for (const url of ["/", MONTH, WEEK]) {
      await page.goto(url)
      await expect(page.locator('a[href*="/calendar/day/"]')).toHaveCount(0)
    }
  })

  test("the view switch moves between month and week", async ({ page }) => {
    await page.goto(MONTH)
    const views = page.getByRole("navigation", { name: "Calendar view" })
    await expect(views.getByRole("link", { name: "Day" })).toHaveCount(0)
    await views.getByRole("link", { name: "Week" }).click()
    await expect(page).toHaveURL(new RegExp(`${WEEK}$`))
    await expect(views.getByRole("link", { name: "Week" })).toHaveAttribute("aria-current", "page")
    await views.getByRole("link", { name: "Month" }).click()
    await expect(page).toHaveURL(new RegExp(`${MONTH}$`))
  })

  test("Prev and Next step a week", async ({ page }) => {
    await page.goto(WEEK)
    await page.getByRole("link", { name: "Next week" }).click()
    await expect(page).not.toHaveURL(new RegExp(`${WEEK}$`))
  })
})
