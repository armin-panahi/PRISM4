import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  DEFAULT_FORMSPREE_ENDPOINT,
  getFormspreeEndpoint,
  resolveFormspreeEndpoint,
} from './contact'

afterEach(() => {
  vi.unstubAllEnvs()
})

describe('Formspree endpoint configuration', () => {
  it.each([undefined, '', '  '])('uses the production endpoint for %s', (value) => {
    expect(resolveFormspreeEndpoint(value)).toBe(DEFAULT_FORMSPREE_ENDPOINT)
  })

  it('uses a trimmed build-time override', () => {
    vi.stubEnv('VITE_FORMSPREE_ENDPOINT', ' https://formspree.io/f/testform ')
    expect(getFormspreeEndpoint()).toBe('https://formspree.io/f/testform')
  })

  it.each([
    'http://formspree.io/f/testform',
    'https://formspree.io.example.com/f/testform',
    'https://formspree.io/f/',
    'https://formspree.io/f/testform?other=1',
  ])('rejects invalid endpoints: %s', (value) => {
    expect(() => resolveFormspreeEndpoint(value)).toThrow('Invalid Formspree endpoint')
  })
})
