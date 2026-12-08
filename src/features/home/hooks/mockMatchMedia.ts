import { vi } from 'vitest'

export function mockMatchMedia(matches: (query: string) => boolean = () => false) {
  const matchMedia = (media: string): MediaQueryList => ({
    matches: matches(media),
    media,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(() => true),
  })
  vi.stubGlobal('matchMedia', matchMedia)
  vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
}
