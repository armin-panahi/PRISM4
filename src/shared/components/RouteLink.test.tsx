// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { RouteLink } from './RouteLink'

const originalTransition = Object.getOwnPropertyDescriptor(document, 'startViewTransition')
const routers: ReturnType<typeof createMemoryRouter>[] = []

afterEach(() => {
  cleanup()
  for (const router of routers.splice(0)) router.dispose()
  if (originalTransition) Object.defineProperty(document, 'startViewTransition', originalTransition)
  else Reflect.deleteProperty(document, 'startViewTransition')
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('RouteLink', () => {
  it.each([
    { from: '/', to: '/team', supported: true, reduced: false, expected: true },
    { from: '/', to: '/projects?tag=React', supported: true, reduced: false, expected: true },
    { from: '/', to: '/#contact', supported: true, reduced: false, expected: false },
    { from: '/projects', to: '/projects?tag=React', supported: true, reduced: false, expected: false },
    { from: '/team', to: '/team/', supported: true, reduced: false, expected: false },
    { from: '/', to: '/blog', supported: true, reduced: true, expected: false },
    { from: '/', to: '/blog', supported: false, reduced: false, expected: false },
  ])('uses the transition option only for eligible navigation: $from -> $to ($supported/$reduced)', async ({ from, to, supported, reduced, expected }) => {
    Object.defineProperty(document, 'startViewTransition', {
      configurable: true,
      value: supported ? vi.fn() : undefined,
    })
    vi.stubGlobal('matchMedia', (media: string) => ({
      matches: reduced && media === '(prefers-reduced-motion: reduce)',
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }))
    const router = createMemoryRouter(
      [
        {
          path: '*',
          element: (
            <RouteLink to={to} state={{ source: 'home' }}>
              Open page
            </RouteLink>
          ),
        },
      ],
      { initialEntries: [from] },
    )
    routers.push(router)
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(undefined)
    render(<RouterProvider router={router} />)
    const link = screen.getByRole('link', { name: 'Open page' })
    expect(link.getAttribute('href')).toBe(to)
    await act(async () => {
      fireEvent.click(link)
    })
    expect(navigate).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ viewTransition: expected, state: { source: 'home' } }))
  })
})
