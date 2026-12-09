import assert from 'node:assert/strict'
import console from 'node:console'
import process from 'node:process'
import { chromium } from 'playwright'

const site = process.argv[2] || 'http://localhost:5173/'
const widths = [320, 375, 390, 767, 768, 1023, 1024, 1025, 1100, 1280, 1440]
const labels = {
  fa: {
    language: /تغییر زبان به انگلیسی/,
    light: 'تغییر به تم روشن',
    dark: 'تغییر به تم تاریک',
    quick: 'دسترسی سریع',
    latest: 'آخرین نوشته‌ها',
    menu: 'منوی اصلی',
    tablet: 'باز کردن منو',
  },
  en: {
    language: /Switch language to Persian/,
    light: 'Switch to light theme',
    dark: 'Switch to dark theme',
    quick: 'Quick links',
    latest: 'Latest posts',
    menu: 'Main',
    tablet: 'Open menu',
  },
}

async function waitForPreferences(page, locale, theme) {
  await page.waitForFunction(
    ({ locale, theme }) => {
      const root = globalThis.document.documentElement
      return (
        root.lang === locale &&
        root.dir === (locale === 'fa' ? 'rtl' : 'ltr') &&
        root.classList.contains('dark') === (theme === 'dark')
      )
    },
    { locale, theme },
  )
}

async function verifyHeader(header, width, locale, theme) {
  const copy = labels[locale]
  const language = header.getByRole('button', { name: copy.language })
  const toggle = header.getByRole('button', { name: theme === 'dark' ? copy.light : copy.dark })
  assert.equal(await language.count(), 1)
  assert.equal(await toggle.count(), 1)
  assert.equal(await language.getByText('EN', { exact: true }).isVisible(), true)
  assert.equal(await language.getByText('FA', { exact: true }).isVisible(), true)
  assert.equal(await language.getAttribute('dir'), 'ltr')

  const desktopNav = header.getByRole('navigation', { name: copy.menu, includeHidden: true })
  const tabletMenu = header.getByRole('button', { name: copy.tablet, includeHidden: true })
  assert.equal(await desktopNav.isVisible(), width >= 1024)
  assert.equal(await tabletMenu.isVisible(), width >= 768 && width < 1024)

  const problems = await header
    .locator('div.overflow-hidden')
    .first()
    .evaluate((shell) => {
      const bounds = shell.getBoundingClientRect()
      const controls = [...shell.querySelectorAll('a, button')]
        .filter((element) => {
          if (element.getAttribute('href') === '#main-content') return false
          const style = globalThis.getComputedStyle(element)
          return element.getClientRects().length > 0 && style.visibility !== 'hidden'
        })
        .map((element) => ({
          name: element.getAttribute('aria-label') || element.textContent.trim(),
          rect: element.getBoundingClientRect(),
        }))
      const errors = []
      const tolerance = 1
      for (const { name, rect } of controls) {
        if (
          rect.left < bounds.left - tolerance ||
          rect.right > bounds.right + tolerance ||
          rect.top < bounds.top - tolerance ||
          rect.bottom > bounds.bottom + tolerance
        ) {
          errors.push(`Clipped control: ${name}`)
        }
      }
      for (let i = 0; i < controls.length; i++) {
        for (let j = i + 1; j < controls.length; j++) {
          const a = controls[i]
          const b = controls[j]
          const overlapX = Math.min(a.rect.right, b.rect.right) - Math.max(a.rect.left, b.rect.left)
          const overlapY = Math.min(a.rect.bottom, b.rect.bottom) - Math.max(a.rect.top, b.rect.top)
          if (overlapX > tolerance && overlapY > tolerance) {
            errors.push(`Overlapping controls: ${a.name} / ${b.name}`)
          }
        }
      }
      return errors
    })
  assert.deepEqual(problems, [], `Header at ${width}px (${locale}, ${theme})`)
}

async function verifyFooter(footer, width, locale) {
  const copy = labels[locale]
  const quick = footer.getByRole('navigation', { name: copy.quick, exact: true })
  const latest = footer.getByRole('navigation', { name: copy.latest, exact: true })
  assert.equal(await quick.count(), 1)
  assert.equal(await latest.count(), 1)
  assert.equal(await quick.getByRole('link').count(), 5)

  const posts = latest.getByRole('link')
  const count = await posts.count()
  assert.ok(count <= 4, 'Footer must show at most four latest articles')
  for (const post of await posts.all()) {
    assert.match((await post.getAttribute('href')) || '', /\/blog\/[^/]+\/?$/)
    assert.ok((await post.innerText()).trim(), 'Article link must have a title')
    const clamp = await post.locator('span').evaluate((element) => {
      return globalThis.getComputedStyle(element).webkitLineClamp
    })
    if (width < 768) assert.equal(clamp, '2', 'Mobile article titles must allow two lines')
    else assert.notEqual(clamp, '2', 'Desktop article titles must remain unclamped')
  }
  if (width < 768) {
    const a = await quick.boundingBox()
    const b = await latest.boundingBox()
    assert.ok(a && b, 'Both footer columns must be visible')
    assert.ok(Math.abs(a.y - b.y) <= 1, 'Footer columns must be side by side')
    assert.ok(a.x + a.width <= b.x + 1 || b.x + b.width <= a.x + 1)
  }
}

const browser = await chromium.launch({ headless: true })
try {
  for (const locale of ['fa', 'en']) {
    const context = await browser.newContext({ reducedMotion: 'reduce' })
    try {
      const page = await context.newPage()
      await page.goto(site)
      await page.evaluate((locale) => {
        globalThis.localStorage.setItem('prism4-lang', locale)
        globalThis.localStorage.setItem('prism4-theme', 'dark')
      }, locale)
      await page.reload()
      await waitForPreferences(page, locale, 'dark')
      await page.evaluate(() => globalThis.document.fonts.ready.then(() => undefined))

      const header = page.locator('.prism-layout > .prism-design > header')
      const footer = page.locator('.prism-layout > .prism-design > footer')
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 })
        await verifyHeader(header, width, locale, 'dark')
        await verifyFooter(footer, width, locale)
        await header.getByRole('button', { name: labels[locale].light }).click()
        await waitForPreferences(page, locale, 'light')
        await verifyHeader(header, width, locale, 'light')
        await header.getByRole('button', { name: labels[locale].dark }).click()
        await waitForPreferences(page, locale, 'dark')
        console.log(`PASS: ${width}px, ${locale}, both themes`)
      }

      await page.setViewportSize({ width: 1024, height: 900 })
      await header.getByRole('button', { name: labels[locale].language }).click()
      const next = locale === 'fa' ? 'en' : 'fa'
      await waitForPreferences(page, next, 'dark')
      await header.getByRole('button', { name: labels[next].light }).click()
      await waitForPreferences(page, next, 'light')
      await page.reload()
      await waitForPreferences(page, next, 'light')
      await verifyHeader(header, 1024, next, 'light')
      await verifyFooter(footer, 1024, next)
      assert.deepEqual(
        await page.evaluate(() => [
          globalThis.localStorage.getItem('prism4-lang'),
          globalThis.localStorage.getItem('prism4-theme'),
        ]),
        [next, 'light'],
      )
      console.log(`PASS: ${locale} to ${next}, theme/language persistence`)
    } finally {
      await context.close()
    }
  }
  console.log('Header and footer browser checks passed.')
} finally {
  await browser.close()
}
