import { describe, expect, it } from 'vitest'
import { requireFormspreeEndpoint, resolveFormspreeEndpoint } from './contact'

describe('Formspree endpoint configuration', () => {
  it('accepts a configured Formspree endpoint and trims whitespace', () => {
    expect(resolveFormspreeEndpoint('  https://formspree.io/f/abc123  ')).toBe(
      'https://formspree.io/f/abc123',
    )
  })

  it.each([
    undefined,
    null,
    42,
    '',
    '   ',
    'https://formspree.io/f/',
    'https://formspree.io/f/YOUR_FORM_ID',
    'http://formspree.io/f/abc123',
    'https://example.com/f/abc123',
    'https://formspree.io.evil.example/f/abc123',
    'https://formspree.io/f/abc123?redirect=other',
    'https://formspree.io/f/abc123#fragment',
    'https://formspree.io/f/abc123/extra',
    '/f/abc123',
  ])('rejects invalid or missing endpoint: %s', (value) => {
    expect(resolveFormspreeEndpoint(value)).toBeUndefined()
  })

  it('returns the configured endpoint for submission', () => {
    expect(requireFormspreeEndpoint('https://formspree.io/f/abc123')).toBe(
      'https://formspree.io/f/abc123',
    )
  })

  it('fails before a request can be sent when no endpoint is configured', () => {
    expect(() => requireFormspreeEndpoint('')).toThrow('Formspree endpoint is not configured')
  })
})
