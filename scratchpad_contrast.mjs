import { chromium } from 'playwright'
import AxeBuilder from '@axe-core/playwright'
const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium-1194/chrome-linux/chrome" })
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } })
const page = await context.newPage()
await page.goto('http://localhost:8000/', { waitUntil: 'networkidle' })
const results = await new AxeBuilder({ page }).withRules(['color-contrast']).analyze()
for (const v of results.violations) {
  for (const n of v.nodes) {
    console.log(n.target.join(' '))
    console.log('   ', (n.any[0]?.message || '').replace(/\s+/g,' ').slice(0,160))
  }
}
await browser.close()
