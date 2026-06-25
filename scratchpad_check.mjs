import { chromium } from 'playwright'
import AxeBuilder from '@axe-core/playwright'
const dir = '/tmp/claude-0/-home-user-adamcolejenkins-com/72217d0e-1c5d-5277-be50-59c5d4b1d5cc/scratchpad'
const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1194/chrome-linux/chrome" })
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } })
const page = await context.newPage()
await page.goto('http://localhost:8000/', { waitUntil: 'networkidle' })
await page.screenshot({ path: dir + '/full.png', fullPage: true })
// open resume modal
await page.getByRole('button', { name: 'Resumé' }).click()
await page.waitForSelector('[role="dialog"]')
await page.screenshot({ path: dir + '/modal.png' })
const dialogFocused = await page.evaluate(() => document.activeElement?.closest('[role=dialog]') != null)
console.log('focus inside dialog after open:', dialogFocused)
await page.keyboard.press('Escape')
await page.waitForSelector('[role="dialog"]', { state: 'detached' })
console.log('modal closed on Escape: true')
// axe scan
const results = await new AxeBuilder({ page }).analyze()
const serious = results.violations.filter(v => ['serious','critical'].includes(v.impact))
console.log('axe serious/critical violations:', serious.length)
for (const v of results.violations) console.log(' -', v.impact, v.id, '(', v.nodes.length, ')')
await browser.close()
