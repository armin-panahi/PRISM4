import assert from 'node:assert/strict'
import { readdir } from 'node:fs/promises'
import process from 'node:process'
import { test } from 'node:test'
import { chromium } from 'playwright'

const base = process.env.PRISM_BASE_PATH || '/'
const origin = 'http://127.0.0.1:4173'

const directories = await readdir('dist/blog', {
  withFileTypes: true,
})

const slugs = directories
  .filter((directory) => directory.isDirectory())
  .map((directory) => directory.name)

const routes = ['blog/', ...slugs.map((slug) => `blog/${slug}/`)]

async function verifyMetadata(page) {
  await page.waitForFunction(() => {
    const doc = globalThis.document
    const heading = doc.querySelector('main h1')
    if (!heading) return false

    const expected = heading.dataset.documentTitle ?? heading.textContent + ' | PRISM4'
    return doc.title === expected
  })

  const icons = page.locator('head link[rel="icon"]')
  assert.equal(await icons.count(), 2)

  for (const file of ['favicon.ico', 'favicon-64.png']) {
    const href = base + file
    assert.equal(await page.locator(`head link[rel="icon"][href="${href}"]`).count(), 1)

    const response = await page.request.get(origin + href)
    assert.equal(response.status(), 200, 'Favicon request failed: ' + href)
    assert.match(response.headers()['content-type'] ?? '', /^image\//i)
    assert.ok((await response.body()).length > 0, 'Empty favicon: ' + href)
    await response.dispose()
  }
}

async function verifyPage(page, route) {
  const response = await page.goto(origin + base + route)

  assert.equal(response?.status(), 200)

  await page.waitForLoadState('networkidle')
  await page.locator('main h1').waitFor()

  assert.equal(await page.locator('.prism-layout').count(), 1)
  assert.equal(await page.locator('main#main-content').count(), 1)

  assert.equal(await page.locator('.prism-layout > .prism-design > header').count(), 1)

  assert.equal(await page.locator('.prism-layout > .prism-design > footer').count(), 1)

  assert.equal(await page.locator('main h1').count(), 1)

  if (route !== 'blog/') {
    const article = page.locator('main article').filter({
      has: page.locator('header h1'),
    })

    assert.equal(await article.count(), 1)
    assert.equal(await article.locator(':scope > header h1').count(), 1)
  }

  const brokenImages = await page.locator('img[src]').evaluateAll(async (images) => {
    await Promise.all(
      images.map(async (image) => {
        image.loading = 'eager'

        try {
          await image.decode()
        } catch {
          // Broken images are reported below.
        }
      }),
    )

    return images
      .filter((image) => !image.complete || image.naturalWidth === 0)
      .map((image) => image.src)
  })

  assert.deepEqual(brokenImages, [], 'Broken images detected')

  await page.evaluate('document.fonts.ready.then(() => true)')

  const stylesheets = await page.locator('link[rel="stylesheet"]').count()

  assert.ok(stylesheets > 0, 'No stylesheet loaded')
  await verifyMetadata(page)
}

test('blog browser verification', async (t) => {
  const browser = await chromium.launch({ headless: true })

  try {
    for (const viewport of [
      { width: 1440, height: 900 },
      { width: 390, height: 844 },
    ]) {
      const context = await browser.newContext({ viewport })

      try {
        const page = await context.newPage()
        const errors = []
        page.on('pageerror', (error) => {
          errors.push(error.message)
        })

        page.on('console', (message) => {
          if (message.type() === 'error') {
            errors.push(message.text())
          }
        })

        page.on('requestfailed', (request) => {
          errors.push(request.url() + ': ' + request.failure()?.errorText)
        })

        page.on('response', (response) => {
          if (response.url().startsWith(origin) && response.status() >= 400) {
            errors.push(response.status() + ': ' + response.url())
          }
        })

        for (const route of routes) {
          await t.test(`${viewport.width}px: ${route}`, async () => {
            errors.length = 0

            await verifyPage(page, route)

            const response = await page.reload()

            assert.equal(response?.status(), 200)

            await page.waitForLoadState('networkidle')
            await page.locator('main h1').waitFor()

            assert.equal(await page.locator('.prism-layout').count(), 1)
            await verifyMetadata(page)
            assert.deepEqual(errors, [], 'Browser errors detected')
          })
        }
      } finally {
        await context.close()
      }
    }
  } finally {
    await browser.close()
  }
})
test('blog browser interactions', async (t) => {
  const browser = await chromium.launch({ headless: true })

  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    })

    const page = await context.newPage()

    try {
      await page.goto(origin + base + 'blog/')
      await page.waitForLoadState('networkidle')

      const language = page.locator('header button:has(span[lang="fa"]):has(span[lang="en"])')

      const theme = page.locator('header button[aria-label][title]')

      await t.test('language switching and persistence', async () => {
        assert.equal(await page.locator('html').getAttribute('lang'), 'fa')

        await language.click()

        await page.waitForFunction('document.documentElement.lang === "en"')

        assert.equal(await page.locator('html').getAttribute('dir'), 'ltr')

        await page.reload()
        await page.waitForLoadState('networkidle')

        assert.equal(await page.locator('html').getAttribute('lang'), 'en')
        await verifyMetadata(page)
      })

      await t.test('theme switching and persistence', async () => {
        const layout = page.locator('.prism-layout')

        const initial = await layout.getAttribute('data-theme')
        const expected = initial === 'dark' ? 'light' : 'dark'

        await theme.click()

        await page.waitForFunction(
          (value) =>
            globalThis.document.querySelector('.prism-layout')?.getAttribute('data-theme') ===
            value,
          expected,
        )

        await page.reload()
        await page.waitForLoadState('networkidle')

        assert.equal(await layout.getAttribute('data-theme'), expected)
      })

      await t.test('desktop navigation', async () => {
        const nav = page.locator('.prism-layout > .prism-design > header nav:visible')

        await nav.locator(`a[href="${base}team"]`).click()
        await page.waitForURL(origin + base + 'team')

        await nav.locator(`a[href="${base}blog"]`).click()
        await page.waitForURL(origin + base + 'blog')

        assert.equal(await page.locator('.prism-layout').count(), 1)
      })

      await t.test('article and related reading navigation', async () => {
        const articleLink = page.locator(`main a[href^="${base}blog/"]`).first()
        const articleHref = await articleLink.getAttribute('href')
        assert.ok(articleHref)

        await articleLink.click()
        await page.waitForURL(origin + articleHref)
        await page.locator('main article > header h1').waitFor()
        await verifyMetadata(page)

        const related = page.locator('main article nav[aria-labelledby="more-articles"]')
        await related.waitFor({ state: 'visible' })

        const relatedCards = related.locator(':scope > ul > li')
        await relatedCards.first().waitFor({ state: 'visible' })

        const count = await relatedCards.count()
        assert.ok(
          count > 0 && count <= 2,
          `Expected one or two related articles, received ${count}`,
        )

        const relatedLink = related.locator(`a[href^="${base}blog/"]`).first()
        const relatedHref = await relatedLink.getAttribute('href')
        assert.ok(relatedHref && relatedHref !== articleHref)

        await relatedLink.click()
        await page.waitForURL(origin + relatedHref)
        await page.locator('main article > header h1').waitFor()
        await verifyMetadata(page)

        const back = page.locator(`main article a[href="${base}blog"]`).first()
        await back.click()
        await page.waitForURL(origin + base + 'blog')
        // The URL can update before the view transition commits the destination.
        await page.locator('main [data-page="blog"] h1#page-title').waitFor({ state: 'visible' })
        await page.locator('main article > header h1').waitFor({ state: 'detached' })
        await verifyMetadata(page)
        assert.equal(await page.locator('main article > header h1').count(), 0)
      })

      await t.test('tablet navigation', async () => {
        await page.setViewportSize({
          width: 820,
          height: 1180,
        })

        const toggle = page.locator('button[aria-controls="tablet-nav-menu"]')

        await toggle.click()

        assert.equal(await toggle.getAttribute('aria-expanded'), 'true')

        await page.locator(`#tablet-nav-menu a[href="${base}team"]`).click()

        await page.waitForURL(origin + base + 'team')
        assert.equal(await toggle.getAttribute('aria-expanded'), 'false')
      })

      await t.test('mobile navigation', async () => {
        await page.setViewportSize({
          width: 390,
          height: 844,
        })

        const nav = page.locator('.prism-layout > .prism-design > nav:visible')

        await nav.locator(`a[href="${base}blog"]`).click()
        await page.waitForURL(origin + base + 'blog')

        assert.equal(await page.locator('main h1').count(), 1)
      })

      await t.test('unknown article route', async () => {
        await page.goto(origin + base + 'blog/nonexistent-test-article')

        await page.waitForLoadState('networkidle')

        assert.equal(await page.locator('main h1').innerText(), 'Page Not Found')

        assert.equal(await page.locator('main article').count(), 0)

        assert.equal(await page.locator('.prism-layout').count(), 1)
      })
    } finally {
      await context.close()
    }
  } finally {
    await browser.close()
  }
})
test('shared fonts and styles across features', async (t) => {
  const browser = await chromium.launch({ headless: true })

  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })

    try {
      const page = await context.newPage()

      for (const locale of ['fa', 'en']) {
        for (const route of ['', 'team', 'projects', 'blog/']) {
          await t.test(`${locale}: /${route}`, async () => {
            await page.goto(origin + base + route)
            await page.waitForLoadState('networkidle')

            const language = page.locator('header button:has(span[lang="fa"]):has(span[lang="en"])')

            const current = await page.locator('html').getAttribute('lang')

            if (current !== locale) {
              await language.click()
            }

            await page.waitForFunction(
              (value) => globalThis.document.documentElement.lang === value,
              locale,
            )

            await page.locator('main h1').waitFor()

            const result = await page.evaluate(async () => {
              const doc = globalThis.document

              await doc.fonts.ready

              const sample = 'سلام فارسی English ۱۲۳'

              const loaded = await doc.fonts.load('400 16px Vazirmatn', sample)

              const heading = doc.querySelector('main h1')
              const layout = doc.querySelector('.prism-layout')

              return {
                stylesheets: doc.styleSheets.length,
                fontFamily: globalThis.getComputedStyle(heading).fontFamily,
                layoutDisplay: globalThis.getComputedStyle(layout).display,
                fontLoaded: loaded.length > 0 && loaded.every((font) => font.status === 'loaded'),
              }
            })

            assert.ok(result.stylesheets > 0, 'No active stylesheets')

            assert.ok(
              result.fontFamily.includes('Vazirmatn') || result.fontFamily.includes('Geist'),
              'Unexpected font family: ' + result.fontFamily,
            )

            assert.equal(result.layoutDisplay, 'flex')
            assert.equal(result.fontLoaded, true)
          })
        }
      }
    } finally {
      await context.close()
    }
  } finally {
    await browser.close()
  }
})
