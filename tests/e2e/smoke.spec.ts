import { test, expect } from '@playwright/test'

test('home page loads with the correct title', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/Adam Cole Jenkins/)
  await expect(page.locator('main#content')).toBeVisible()
})
