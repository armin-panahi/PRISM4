import assert from 'node:assert/strict'
import process from 'node:process'
import console from 'node:console'
import { URL } from 'node:url'
import { chromium } from 'playwright'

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

  const routes = [
    { path: '', selector: 'main h1#hero-title' },
    { path: 'team', title: 'Team | PRISM4' },
    { path: 'projects', title: 'Ù¾Ø±ÙˆÚ˜Ù‡ Ù‡Ø§ | PRISM4' },
    { path: 'projects?member=test', title: 'Ù¾Ø±ÙˆÚ˜Ù‡ Ù‡Ø§ | PRISM4' },
    { path: 'blog', title: 'Blog | PRISM4' },
  ]

  await page.addInitScript(() => {
    globalThis.localStorage.setItem('prism4-lang', 'en')
  })

  for (const route of routes) {
    const url = new URL(route.path, base)

    for (const reload of [false, true]) {
      const response = reload
        ? await page.reload({ waitUntil: 'load' })
        : await page.goto(url.href, { waitUntil: 'load' })

      assert.ok(response)
      assert.ok([200, 404].includes(response.status()))

      const selector = route.selector ?? `main h1[data-document-title="${route.title}"]`

      await page.locator(selector).waitFor({
        state: 'visible',
      })

      const current = new URL(page.url())

      assert.equal(current.pathname.replace(/\/$/, ''), url.pathname.replace(/\/$/, ''))

      assert.equal(current.search, url.search)

      console.log(`PASS: ${route.path || '/'} ${reload ? '(reload)' : ''}`)
    }
  }

  await page.goto(new URL('unknown-deployment-route', base).href)

  const heading = page.locator('main h1').first()

  await heading.waitFor({ state: 'visible' })

  assert.match(await heading.innerText(), /404|not found|Ù¾ÛŒØ¯Ø§ Ù†Ø´Ø¯|ÛŒØ§ÙØª Ù†Ø´Ø¯/i)

  assert.deepEqual(errors, [])

  console.log('Deployment browser checks passed.')
} finally {
  await browser.close()
}
