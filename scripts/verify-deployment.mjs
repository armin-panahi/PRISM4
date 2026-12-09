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

  await page.addInitScript(() => {
    globalThis.localStorage.setItem('prism4-lang', 'en')
  })

  const routes = [
    { path: '', selector: 'main h1#hero-title' },
    { path: 'team', selector: 'main h1[data-document-title="Team | PRISM4"]' },
    { path: 'projects', selector: 'main h1#page-title[data-document-title]' },
    {
      path: 'projects?member=test',
      selector: 'main h1#page-title[data-document-title]',
    },
    { path: 'blog', selector: 'main h1[data-document-title="Blog | PRISM4"]' },
  ]

  for (const route of routes) {
    const url = new URL(route.path, base)

    for (const reload of [false, true]) {
      const response = reload
        ? await page.reload({ waitUntil: 'load' })
        : await page.goto(url.href, { waitUntil: 'load' })

      assert.ok(response)

      const allowedStatuses = base.pathname === '/' ? [200] : [200, 404]
      assert.ok(allowedStatuses.includes(response.status()))

      const heading = page.locator(route.selector)
      await heading.waitFor({ state: 'visible' })

      if (route.path.startsWith('projects')) {
        const title = await heading.getAttribute('data-document-title')

        assert.equal(title, '\u067e\u0631\u0648\u0698\u0647 \u0647\u0627 | PRISM4')
      }

      const current = new URL(page.url())

      assert.equal(current.origin, url.origin)
      assert.equal(current.pathname.replace(/\/$/, ''), url.pathname.replace(/\/$/, ''))
      assert.equal(current.search, url.search)

      console.log(`PASS: ${route.path || '/'} ${reload ? '(reload)' : ''}`)
    }
  }

  await page.goto(new URL('unknown-deployment-route', base).href)

  const heading = page.locator('main h1').first()

  await heading.waitFor({ state: 'visible' })

  assert.match(
    await heading.innerText(),
    /404|not found|\u067e\u06cc\u062f\u0627 \u0646\u0634\u062f|\u06cc\u0627\u0641\u062a \u0646\u0634\u062f/i,
  )

  assert.deepEqual(errors, [])

  console.log('PASS: unknown route')
  console.log('Deployment browser checks passed.')
} finally {
  await browser.close()
}
