import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe('portfolio journeys', () => {
  test('renders the main sections from content', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('#experience')).toBeVisible()
    await expect(page.locator('#skills [role="meter"]').first()).toBeVisible()
    await expect(page.locator('#work .project')).toHaveCount(3)
    await expect(page.locator('#about')).toBeVisible()
  })

  test('skip link is the first focusable element', async ({ page }) => {
    await page.goto('/')
    await page.keyboard.press('Tab')
    await expect(page.locator('a.skip-link')).toBeFocused()
  })

  test('in-page anchor scrolls to the experience section', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: /learn more/i }).click()
    await expect(page).toHaveURL(/#experience$/)
  })

  test('resume modal: open, focus trap, Escape closes and returns focus', async ({ page }) => {
    await page.goto('/')
    const trigger = page.getByRole('button', { name: 'Resumé' })
    await trigger.click()

    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog).toHaveAttribute('aria-modal', 'true')

    // Focus is inside the dialog.
    expect(await page.evaluate(() => !!document.activeElement?.closest('[role=dialog]'))).toBe(true)

    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(trigger).toBeFocused()
  })

  test('resume print button triggers window.print', async ({ page }) => {
    await page.addInitScript(() => {
      // @ts-expect-error test flag
      window.__printed = false
      window.print = () => {
        // @ts-expect-error test flag
        window.__printed = true
      }
    })
    await page.goto('/')
    await page.getByRole('button', { name: 'Resumé' }).click()
    await page.getByRole('button', { name: 'Print resume' }).click()
    // @ts-expect-error test flag
    expect(await page.evaluate(() => window.__printed)).toBe(true)
  })

  test('social links are safe and labelled', async ({ page }) => {
    await page.goto('/')
    const links = page.locator('footer .social-media a')
    const count = await links.count()
    expect(count).toBeGreaterThan(0)
    for (let i = 0; i < count; i++) {
      await expect(links.nth(i)).toHaveAttribute('rel', /noopener/)
      await expect(links.nth(i)).toHaveAttribute('target', '_blank')
      await expect(links.nth(i)).toHaveAttribute('aria-label', /Find me on/)
    }
  })

  test('project website links open externally', async ({ page }) => {
    await page.goto('/')
    const visit = page.getByRole('link', { name: 'Visit Website' }).first()
    await expect(visit).toHaveAttribute('target', '_blank')
    await expect(visit).toHaveAttribute('href', /^https?:\/\//)
  })

  test('has no serious or critical accessibility violations', async ({ page }) => {
    await page.goto('/')
    const results = await new AxeBuilder({ page }).analyze()
    const serious = results.violations.filter(
      (v) => v.impact === 'serious' || v.impact === 'critical',
    )
    expect(serious).toEqual([])
  })

  test('the open resume modal has no serious/critical a11y violations', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: 'Resumé' }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
    const results = await new AxeBuilder({ page }).analyze()
    const serious = results.violations.filter(
      (v) => v.impact === 'serious' || v.impact === 'critical',
    )
    expect(serious).toEqual([])
  })
})
