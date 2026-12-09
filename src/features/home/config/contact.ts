const FORMSPREE_ENDPOINT_PATTERN = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/

export function resolveFormspreeEndpoint(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined

  const endpoint = value.trim()
  return FORMSPREE_ENDPOINT_PATTERN.test(endpoint) ? endpoint : undefined
}

export const FORMSPREE_ENDPOINT = resolveFormspreeEndpoint(import.meta.env?.VITE_FORMSPREE_ENDPOINT)

export function requireFormspreeEndpoint(endpoint = FORMSPREE_ENDPOINT): string {
  if (!endpoint) throw new Error('Formspree endpoint is not configured')
  return endpoint
}
