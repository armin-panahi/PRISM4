import { getFormspreeEndpoint } from '../config/contact'
import type { ContactValues } from '../utils/contactValidation'

export type ContactSubmission = ContactValues & { _gotcha?: string }

const REQUEST_TIMEOUT_MS = 15_000

export async function submitContact(values: ContactSubmission): Promise<void> {
  const endpoint = getFormspreeEndpoint()
  const body = new FormData()
  body.set('name', values.name.trim())
  body.set('email', values.email.trim())
  body.set('message', values.message.trim())
  body.set('_gotcha', values._gotcha ?? '')

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body,
      signal: controller.signal,
      credentials: 'omit',
    })

    if (!response.ok) throw new Error(`Contact submission failed (${response.status})`)
  } finally {
    clearTimeout(timeout)
  }
}
