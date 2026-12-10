// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DesignProviders } from '../../../shared/prism-design/layouts/DesignProviders'
import { en } from '../../../shared/prism-design/i18n/en'
import { fa } from '../../../shared/prism-design/i18n/fa'
import { ContactSection } from '../components/ContactSection'
import ContactForm from '../components/ContactForm'
import { submitContact } from '../services/submitContact'
import { mockMatchMedia } from '../hooks/mockMatchMedia'

const ENDPOINT = 'https://formspree.io/f/testform'
const request = vi.fn<typeof fetch>()

function renderForm(locale: 'fa' | 'en' = 'en', section = false) {
  window.localStorage.setItem('prism4-lang', locale)
  return render(
    <MemoryRouter>
      <DesignProviders>{section ? <ContactSection /> : <ContactForm onSubmit={submitContact} />}</DesignProviders>
    </MemoryRouter>,
  )
}

function fillForm(locale: 'fa' | 'en' = 'en') {
  const f = (locale === 'fa' ? fa : en).contact.form
  const name = screen.getByLabelText<HTMLInputElement>(f.name)
  const email = screen.getByLabelText<HTMLInputElement>(f.email)
  const message = screen.getByLabelText<HTMLTextAreaElement>(f.message)
  fireEvent.change(name, { target: { value: 'PRISM4' } })
  fireEvent.change(email, { target: { value: 'test@example.com' } })
  fireEvent.change(message, { target: { value: 'This is a test message.' } })
  return { name, email, message }
}

beforeEach(() => {
  mockMatchMedia((query) => query.includes('prefers-reduced-motion'))
  vi.stubGlobal('IntersectionObserver', undefined)
  vi.stubGlobal('fetch', request)
  vi.stubEnv('VITE_FORMSPREE_ENDPOINT', ENDPOINT)
  request.mockReset()
})

afterEach(() => {
  cleanup()
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
  document.documentElement.lang = 'fa'
  document.documentElement.dir = 'rtl'
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

describe('Contact delivery', () => {
  it('connects the actual Home section to the Formspree service', async () => {
    request.mockResolvedValue(new Response(null, { status: 200 }))
    renderForm('en', true)
    const button = await screen.findByRole('button', { name: en.contact.form.submit })
    expect(screen.queryByText(en.contact.form.demoNote)).toBeNull()
    const { name, email, message } = fillForm()
    fireEvent.click(button)
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain(en.contact.form.sentResult))
    expect(request).toHaveBeenCalledTimes(1)
    expect(request.mock.calls[0]?.[0]).toBe(ENDPOINT)
    expect([name.value, email.value, message.value]).toEqual(['', '', ''])
  })

  it('does not send invalid input and focuses the first invalid field', () => {
    renderForm()
    fireEvent.click(screen.getByRole('button', { name: en.contact.form.submit }))
    expect(request).not.toHaveBeenCalled()
    expect(document.activeElement).toBe(screen.getByLabelText(en.contact.form.name))
  })

  it('locks submission and fields while a request is pending', async () => {
    let complete!: (response: Response) => void
    request.mockReturnValue(
      new Promise<Response>((resolve) => {
        complete = resolve
      }),
    )
    renderForm()
    const { name } = fillForm()
    const form = screen.getByRole('form', { name: en.contact.form.label })
    fireEvent.submit(form)
    fireEvent.submit(form)
    expect(request).toHaveBeenCalledTimes(1)
    expect(screen.getByRole<HTMLButtonElement>('button', { name: en.contact.form.sending }).disabled).toBe(true)
    expect(form.getAttribute('aria-busy')).toBe('true')
    expect(name.readOnly).toBe(true)
    complete(new Response(null, { status: 200 }))
    await waitFor(() => expect(form.getAttribute('aria-busy')).toBe('false'))
    expect(name.readOnly).toBe(false)
    expect(name.value).toBe('')
  })

  it.each(['en', 'fa'] as const)('preserves fields after a failed request and allows retry in %s', async (locale) => {
    const f = (locale === 'fa' ? fa : en).contact.form
    request.mockResolvedValueOnce(new Response(null, { status: 429 })).mockResolvedValueOnce(new Response(null, { status: 200 }))
    renderForm(locale)
    const { name, email, message } = fillForm(locale)
    fireEvent.click(screen.getByRole('button', { name: f.submit }))
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain(f.error))
    expect([name.value, email.value, message.value]).toEqual(['PRISM4', 'test@example.com', 'This is a test message.'])
    fireEvent.click(screen.getByRole('button', { name: f.submit }))
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain(f.sentResult))
    expect(request).toHaveBeenCalledTimes(2)
    expect([name.value, email.value, message.value]).toEqual(['', '', ''])
  })
})
