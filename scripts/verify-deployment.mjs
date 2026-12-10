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
  const routes = [
    {
      path: '',
      selector: 'main h1#hero-title',
    },
    {
      path: 'team',
      selector: 'main [data-page="team"] h1#page-title',
    },
    {
      path: 'projects',
      selector: 'main [data-page="projects"] h1#page-title',
    },
    {
      path: 'projects?member=test',
      selector: 'main [data-page="projects"] h1#page-title',
    },
    {
      path: 'blog',
      selector: 'main [data-page="blog"] h1#page-title',
    },
  ]

  for (const locale of ['en', 'fa']) {
    const page = await browser.newPage()
    const errors = []

    page.on('pageerror', (error) => {
      errors.push(error.message)
    })

    await page.addInitScript((language) => {
      globalThis.localStorage.setItem('prism4-lang', language)
    }, locale)

    async function verifyHeading(selector) {
      const heading = page.locator(selector)

      await page.waitForFunction(
        (language) => globalThis.document.documentElement.lang === language,
        locale,
      )

      await heading.waitFor({ state: 'visible' })

      assert.equal(await heading.count(), 1)
      assert.equal(await page.locator('main h1').count(), 1)

      const title = await heading.getAttribute('data-document-title')

      assert.ok(title, 'Missing document title metadata')

      await page.waitForFunction(
        (expectedTitle) => globalThis.document.title === expectedTitle,
        title,
      )

      assert.equal(await page.title(), title)
    }

    function verifyUrl(url) {
      const current = new URL(page.url())

      assert.equal(current.origin, url.origin)
      assert.equal(current.pathname.replace(/\/$/, ''), url.pathname.replace(/\/$/, ''))
      assert.equal(current.search, url.search)
    }

    try {
      for (const route of routes) {
        const url = new URL(route.path, base)

        for (const reload of [false, true]) {
          const response = reload
            ? await page.reload({ waitUntil: 'load' })
            : await page.goto(url.href, { waitUntil: 'load' })

          assert.ok(response)

          const allowedStatuses = base.pathname === '/' ? [200] : [200, 404]

          assert.ok(
            allowedStatuses.includes(response.status()),
            `Unexpected HTTP status: ${response.status()} for ${url.href}`,
          )

          await verifyHeading(route.selector)

          verifyUrl(url)

          console.log(`PASS [${locale}]: ${route.path || '/'} ${reload ? '(reload)' : ''}`)
        }
      }

      const unknownUrl = new URL('unknown-deployment-route', base)
      const response = await page.goto(unknownUrl.href, {
        waitUntil: 'load',
      })

      assert.ok(response)
      assert.ok([200, 404].includes(response.status()))

      await verifyHeading('main [data-page="not-found"] h1#page-title')

      verifyUrl(unknownUrl)

      assert.deepEqual(errors, [])

      console.log(`PASS [${locale}]: unknown route`)
    } finally {
      await page.close()
    }
  }

  console.log('Deployment browser checks passed.')
} finally {
  await browser.close()
}
