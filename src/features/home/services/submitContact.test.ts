import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { submitContact } from './submitContact'

const ENDPOINT = 'https://formspree.io/f/testform'
const VALUES = { name: ' PRISM4 ', email: ' test@example.com ', message: ' A test message. ' }

const request = vi.fn<typeof fetch>()

beforeEach(() => {
  request.mockReset()
  vi.stubGlobal('fetch', request)
  vi.stubEnv('VITE_FORMSPREE_ENDPOINT', ENDPOINT)
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

describe('Formspree submission', () => {
  it('posts the trimmed form fields without credentials', async () => {
    request.mockResolvedValue(new Response(null, { status: 200 }))
    await submitContact(VALUES)

    expect(request).toHaveBeenCalledTimes(1)
    const [url, options] = request.mock.calls[0]!
    expect(url).toBe(ENDPOINT)
    expect(options).toMatchObject({
      method: 'POST',
      headers: { Accept: 'application/json' },
      credentials: 'omit',
    })
    const body = options?.body as FormData
    expect(body.get('name')).toBe('PRISM4')
    expect(body.get('email')).toBe('test@example.com')
    expect(body.get('message')).toBe('A test message.')
    expect(body.get('_gotcha')).toBe('')
  })

  it('forwards a filled honeypot to Formspree', async () => {
    request.mockResolvedValue(new Response(null, { status: 200 }))
    await submitContact({ ...VALUES, _gotcha: 'bot' })
    const body = request.mock.calls[0]?.[1]?.body as FormData
    expect(body.get('_gotcha')).toBe('bot')
  })

  it.each([400, 403, 404, 422, 429, 500])('rejects HTTP %s', async (status) => {
    request.mockResolvedValue(new Response(null, { status }))
    await expect(submitContact(VALUES)).rejects.toThrow(`(${status})`)
  })

  it('propagates a network failure without retrying automatically', async () => {
    request.mockRejectedValue(new TypeError('Failed to fetch'))
    await expect(submitContact(VALUES)).rejects.toThrow('Failed to fetch')
    expect(request).toHaveBeenCalledTimes(1)
  })

  it('does not send to an invalid configured endpoint', async () => {
    vi.stubEnv('VITE_FORMSPREE_ENDPOINT', 'https://example.com/f/testform')
    await expect(submitContact(VALUES)).rejects.toThrow('Invalid Formspree endpoint')
    expect(request).not.toHaveBeenCalled()
  })

  it('aborts a stalled request after 15 seconds', async () => {
    vi.useFakeTimers()
    request.mockImplementation((_url, options) => {
      return new Promise<Response>((_resolve, reject) => {
        options?.signal?.addEventListener('abort', () => reject(new Error('Aborted')), {
          once: true,
        })
      })
    })
    const result = expect(submitContact(VALUES)).rejects.toThrow('Aborted')
    await vi.advanceTimersByTimeAsync(15_000)
    await result
    expect(request.mock.calls[0]?.[1]?.signal?.aborted).toBe(true)
  })
})
