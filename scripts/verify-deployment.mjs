import assert from 'node:assert/strict'
import process from 'node:process'
import { chromium } from 'playwright'
import console from 'node:console'
import { URL } from 'node:url'

const site = process.argv[2]

assert.ok(site, 'Deployment URL is required')

const base = new URL(site.replace(/\/?$/, '/'))
const browser = await chromium.launch({ headless: true })

try {
  const page = await browser.newPage()
  const errors = []

  page.on('pageerror', (error) => {
    errors.push(error.message)
  })

  const routes = ['', 'team', 'projects', 'projects?member=test', 'blog']

  for (const route of routes) {
    const url = new URL(route, base)

    for (const reload of [false, true]) {
      const response = reload
        ? await page.reload({ waitUntil: 'load' })
        : await page.goto(url.href, { waitUntil: 'load' })

      assert.ok(response)
      assert.ok([200, 404].includes(response.status()))

      await page.locator('main h1').first().waitFor({
        state: 'visible',
      })

      assert.equal(new URL(page.url()).search, url.search)

      console.log(`PASS: ${route || '/'} ${reload ? '(reload)' : ''}`)
    }
  }

  await page.goto(new URL('unknown-deployment-route', base).href)

  await page.locator('main h1').first().waitFor({
    state: 'visible',
  })

  const heading = await page.locator('main h1').first().innerText()

  assert.match(heading, /404|not found|پیدا نشد|یافت نشد/i)

  assert.deepEqual(errors, [])

  console.log('Deployment browser checks passed.')
} finally {
  await browser.close()
}
