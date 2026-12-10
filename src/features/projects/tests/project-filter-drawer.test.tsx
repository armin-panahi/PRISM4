// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { ProjectFilterDrawer } from '../components/ProjectFilterDrawer'

beforeEach(() => {
  vi.stubGlobal('matchMedia', (media: string): MediaQueryList => ({
    matches: media === '(width < 48rem)',
    media,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(() => true),
  }))
  vi.stubGlobal('visualViewport', undefined)
  vi.stubGlobal('innerHeight', 800)
  vi.stubGlobal('scrollY', 0)
  vi.stubGlobal('scrollBy', vi.fn())
  vi.stubGlobal('ResizeObserver', undefined)
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

function renderDrawer() {
  render(
    <ProjectFilterDrawer hasFilters actions={<button type="button">Reset filters</button>}>
      <input aria-label="Project search" type="search" />
    </ProjectFilterDrawer>,
  )
  const trigger = screen.getByRole('button', { expanded: false })
  const panel = document.getElementById(trigger.getAttribute('aria-controls') ?? '')
  const toolbar = trigger.parentElement
  if (!panel || !toolbar) throw new Error('Expected the filter disclosure')
  return { trigger, panel, toolbar }
}

it('opens and closes the disclosure with its trigger', () => {
  const { trigger, panel } = renderDrawer()
  expect(panel.hidden).toBe(true)
  expect(screen.queryByRole('searchbox')).toBeNull()

  fireEvent.click(trigger)
  expect(trigger.getAttribute('aria-expanded')).toBe('true')
  expect(panel.hidden).toBe(false)
  expect(within(panel).getByRole('searchbox', { name: 'Project search' })).toBeDefined()
  expect(within(panel).getByRole('button', { name: 'Reset filters' })).toBeDefined()

  fireEvent.click(trigger)
  expect(trigger.getAttribute('aria-expanded')).toBe('false')
  expect(panel.hidden).toBe(true)
  expect(screen.queryByRole('searchbox')).toBeNull()
})

it('closes with the results button and restores focus to the trigger', () => {
  const { trigger, panel } = renderDrawer()
  fireEvent.click(trigger)
  const done = within(panel).getByRole('button', { name: '\u0645\u0634\u0627\u0647\u062f\u0647 \u0646\u062a\u0627\u06cc\u062c' })
  act(() => done.focus())
  fireEvent.click(done)

  expect(panel.hidden).toBe(true)
  expect(trigger.getAttribute('aria-expanded')).toBe('false')
  expect(document.activeElement).toBe(trigger)
})

it('dismisses the open disclosure with Escape from a filter input', () => {
  const { trigger, panel } = renderDrawer()
  fireEvent.click(trigger)
  const input = within(panel).getByRole('searchbox')
  act(() => input.focus())
  fireEvent.keyDown(input, { key: 'Escape' })

  expect(panel.hidden).toBe(true)
  expect(trigger.getAttribute('aria-expanded')).toBe('false')
  expect(document.activeElement).toBe(trigger)
})

it('switches between sticky and page-flow layouts when the viewport height changes', () => {
  const { trigger, panel, toolbar } = renderDrawer()
  toolbar.style.scrollMarginBlockStart = '80px'
  vi.spyOn(trigger, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 80, 320, 44))
  vi.spyOn(panel, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 136, 320, 360))

  fireEvent.click(trigger)
  expect(toolbar.dataset.pageFlow).toBe('false')

  vi.stubGlobal('innerHeight', 500)
  fireEvent.resize(window)
  expect(toolbar.dataset.pageFlow).toBe('true')
  expect(panel.hidden).toBe(false)

  vi.stubGlobal('innerHeight', 800)
  fireEvent.resize(window)
  expect(toolbar.dataset.pageFlow).toBe('false')
  expect(trigger.getAttribute('aria-expanded')).toBe('true')
})

it('hides on downward scroll, reveals on upward scroll and remains visible when open or focused', () => {
  vi.stubGlobal('scrollY', 100)
  const { trigger, panel, toolbar } = renderDrawer()
  function scrollTo(y: number) {
    vi.stubGlobal('scrollY', y)
    fireEvent.scroll(window)
  }

  scrollTo(124)
  expect(toolbar.dataset.scrollHidden).toBe('true')
  scrollTo(121)
  expect(toolbar.dataset.scrollHidden).toBe('true')
  scrollTo(118)
  expect(toolbar.dataset.scrollHidden).toBe('false')

  scrollTo(142)
  expect(toolbar.dataset.scrollHidden).toBe('true')
  act(() => trigger.focus())
  expect(toolbar.dataset.scrollHidden).toBe('false')
  scrollTo(200)
  expect(toolbar.dataset.scrollHidden).toBe('false')

  fireEvent.click(trigger)
  act(() => trigger.blur())
  scrollTo(240)
  expect(toolbar.dataset.scrollHidden).toBe('false')
  expect(panel.hidden).toBe(false)
})
