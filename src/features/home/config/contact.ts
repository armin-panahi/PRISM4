// A Formspree submission endpoint is public, not an API key.
export const DEFAULT_FORMSPREE_ENDPOINT = 'https://formspree.io/f/xjyrgado'

const ENDPOINT_PATTERN = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/

export function resolveFormspreeEndpoint(value: unknown): string {
  const endpoint = typeof value === 'string' ? value.trim() : ''
  if (!endpoint) return DEFAULT_FORMSPREE_ENDPOINT
  if (!ENDPOINT_PATTERN.test(endpoint)) throw new Error('Invalid Formspree endpoint')
  return endpoint
}

export function getFormspreeEndpoint(): string {
  return resolveFormspreeEndpoint(import.meta.env.VITE_FORMSPREE_ENDPOINT)
}
