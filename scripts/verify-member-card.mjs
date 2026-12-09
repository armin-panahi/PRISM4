/* global document, getComputedStyle, localStorage */
import assert from 'node:assert/strict'
import { log } from 'node:console'
import process from 'node:process'
import { setTimeout } from 'node:timers/promises'
import { URL } from 'node:url'
import { chromium } from 'playwright'

// Run against npm run preview in a separate terminal. This is intentionally
// separate from npm run check because it needs a running production server.
const base = new URL(process.argv[2] ?? 'http://localhost:4173/')
if (!base.pathname.endsWith('/')) base.pathname += '/'
const url = (path) => new URL(path, base).href

async function checkLinkHitTargets(card) {
  const socialLinks = card.locator('footer a')
  assert.ok((await socialLinks.count()) > 0, 'Expected independent contact links')
  for (const link of await socialLinks.all()) {
    await link.evaluate((element) => element.scrollIntoView({ block: 'center', inline: 'nearest' }))
    const hit = await link.evaluate((element) => {
      const rect = element.getBoundingClientRect()
      const target = document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2)
      return target?.closest('a') === element
    })
    assert.ok(hit, `Contact link is covered: ${await link.getAttribute('href')}`)
  }
}

async function checkCardMode(card, stretched) {
  await card.waitFor()
  assert.equal(await card.getAttribute('data-stretched-link'), stretched ? 'true' : null)
  const name = card.locator('h2 a')
  const overlay = await name.evaluate((element) => getComputedStyle(element, '::after').content)
  assert.equal(overlay !== 'none' && overlay !== 'normal', stretched, 'Unexpected link overlay')
  assert.equal(await card.locator(':scope > a').getAttribute('draggable'), 'false')
  await checkLinkHitTargets(card)
}

async function verifySwipe(context, page, track) {
  const body = track.locator('article').first().locator('p').last()
  await body.evaluate((element) => element.scrollIntoView({ block: 'center', inline: 'nearest' }))
  const direction = await track.evaluate((element) => getComputedStyle(element).direction)
  const before = await track.evaluate((element) => element.scrollLeft)
  const pathname = new URL(page.url()).pathname
  const rect = await body.boundingBox()
  const trackRect = await track.boundingBox()
  assert.ok(rect && trackRect, 'Expected a visible card and carousel')
  const left = Math.max(rect.x, trackRect.x, 0) + 10
  const right = Math.min(rect.x + rect.width, trackRect.x + trackRect.width, 390) - 10
  assert.ok(right - left > 100, 'Not enough visible width for the touch gesture')
  const y = Math.round(rect.y + rect.height / 2)
  const start = direction === 'rtl' ? left : right
  const end = direction === 'rtl' ? right : left
  const cdp = await context.newCDPSession(page)
  try {
    await cdp.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x: start, y }],
    })
    for (let step = 1; step <= 8; step += 1) {
      await cdp.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: [{ x: start + ((end - start) * step) / 8, y }],
      })
      await setTimeout(20)
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    // Allow native scroll snapping and any resulting click to settle.
    await setTimeout(700)
    const after = await track.evaluate((element) => element.scrollLeft)
    assert.ok(Math.abs(after - before) > 10, 'The touch gesture did not scroll the carousel')
    assert.equal(new URL(page.url()).pathname, pathname, 'Touch scrolling opened a resume')
  } finally {
    await cdp.detach()
  }
}

async function verifyKeyboard(page, card) {
  const name = card.locator('h2 a')
  await page.keyboard.press('Tab')
  await card.locator(':scope > a').focus()
  await page.keyboard.press('Tab')
  assert.ok(await name.evaluate((element) => element === document.activeElement))
  const outline = await name.evaluate((element) => {
    const style = getComputedStyle(element)
    return (
      element.matches(':focus-visible') &&
      style.outlineStyle !== 'none' &&
      style.outlineWidth !== '0px'
    )
  })
  assert.ok(outline, 'The resume link has no visible keyboard focus')
  const href = await name.getAttribute('href')
  await page.keyboard.press('Enter')
  await page.waitForURL((next) => next.pathname === new URL(href, base).pathname)
}

const browser = await chromium.launch()
try {
  for (const locale of ['en', 'fa']) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      reducedMotion: 'reduce',
    })
    try {
      await context.addInitScript((language) => {
        localStorage.setItem('prism4-lang', language)
      }, locale)
      const page = await context.newPage()
      for (const [path, selector] of [
        ['', '#team ul'],
        ['projects/sam-market', '[aria-labelledby="project-members-title"] ul'],
      ]) {
        await page.goto(url(path))
        const track = page.locator(selector)
        const firstCard = track.locator('article').first()
        await checkCardMode(firstCard, false)
        await verifySwipe(context, page, track)
        await verifyKeyboard(page, firstCard)
      }
      await page.goto(url('team'))
      const teamCard = page.locator('#team-members article').first()
      await checkCardMode(teamCard, true)
      const resumeHref = await teamCard.locator('h2 a').getAttribute('href')
      const bio = teamCard.locator('p').last()
      await bio.evaluate((element) => {
        element.scrollIntoView({ block: 'center', inline: 'nearest' })
      })
      // Click the body coordinates; the intentionally stretched link receives the click.
      const box = await bio.boundingBox()
      assert.ok(box, 'Expected the Team card biography')
      await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2)
      await page.waitForURL((next) => next.pathname === new URL(resumeHref, base).pathname)
      log(`MemberCard browser checks passed (${locale})`)
    } finally {
      await context.close()
    }
  }
} finally {
  await browser.close()
}
