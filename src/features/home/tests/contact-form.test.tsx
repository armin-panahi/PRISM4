// @vitest-environment jsdom
import type { ReactNode } from 'react'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DesignProviders } from '../../../shared/prism-design/layouts/DesignProviders'
import ContactForm, { FORMSPREE_ENDPOINT } from '../components/ContactForm'
import { mockMatchMedia } from '../hooks/mockMatchMedia'

function renderContact(children: ReactNode, locale = 'en') {
  window.localStorage.setItem('prism4-lang', locale)
  return render(
    <MemoryRouter>
      <DesignProviders>{children}</DesignProviders>
    </MemoryRouter>,
  )
}

beforeEach(() => {
  mockMatchMedia((query) => query.includes('prefers-reduced-motion'))
})

afterEach(() => {
  cleanup()
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
  document.documentElement.lang = 'fa'
  document.documentElement.dir = 'rtl'
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('Contact form', () => {
  it('validates fields and submits to the real Formspree endpoint with loading and success states', async () => {
    let resolveFetch!: (value: Response) => void
    const fetchMock = vi.fn(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve
        }),
    )
    vi.stubGlobal('fetch', fetchMock)

    renderContact(<ContactForm />)
    const form = screen.getByRole('form', { name: 'PRISM4 contact form' })
    expect(form.getAttribute('action')).toBe(FORMSPREE_ENDPOINT)

    const submit = screen.getByRole('button', { name: 'Send Message' })
    fireEvent.click(submit)

    const name = screen.getByLabelText('Full name') as HTMLInputElement
    expect(name.getAttribute('aria-invalid')).toBe('true')
    expect(document.activeElement).toBe(name)
    expect(fetchMock).not.toHaveBeenCalled()

    fireEvent.change(name, { target: { value: 'Nima' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'nima@example.com' } })
    fireEvent.change(screen.getByLabelText('Subject'), { target: { value: 'Project collaboration' } })
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'Hello team, let us collaborate on a UI build.' } })

    fireEvent.click(submit)
    expect(fetchMock).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledWith(
      FORMSPREE_ENDPOINT,
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({ Accept: 'application/json' }),
      }),
    )

    const busyButton = screen.getByRole('button', { name: /Sending/ }) as HTMLButtonElement
    expect(busyButton.disabled).toBe(true)
    expect(form.getAttribute('aria-busy')).toBe('true')

    resolveFetch({
      ok: true,
      json: async () => ({ ok: true }),
    } as Response)

    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Your message was sent successfully.'))
    expect(name.value).toBe('')
  })

  it('preserves user input, displays server field errors, and allows retry when Formspree fails', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: false,
        json: async () => ({
          error: 'Validation failed',
          errors: [{ field: 'email', message: 'Email domain rejected' }],
        }),
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ ok: true }),
      } as Response)
    vi.stubGlobal('fetch', fetchMock)

    renderContact(<ContactForm />)
    const name = screen.getByLabelText('Full name') as HTMLInputElement
    const email = screen.getByLabelText('Email') as HTMLInputElement
    const subject = screen.getByLabelText('Subject') as HTMLInputElement
    const message = screen.getByLabelText('Message') as HTMLTextAreaElement

    fireEvent.change(name, { target: { value: 'Arman' } })
    fireEvent.change(email, { target: { value: 'arman@example.com' } })
    fireEvent.change(subject, { target: { value: 'Design feedback' } })
    fireEvent.change(message, { target: { value: 'Checking Formspree error preservation and retry.' } })
    fireEvent.click(screen.getByRole('button', { name: 'Send Message' }))

    await waitFor(() => expect(screen.getByRole('alert').textContent).toContain('Validation failed'))
    expect(email.getAttribute('aria-invalid')).toBe('true')
    expect(screen.getByText('Email domain rejected')).toBeDefined()
    expect(name.value).toBe('Arman')
    expect(email.value).toBe('arman@example.com')
    expect(subject.value).toBe('Design feedback')
    expect(message.value).toBe('Checking Formspree error preservation and retry.')

    fireEvent.click(screen.getByRole('button', { name: 'Try Again' }))
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Your message was sent successfully.'))
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('renders Persian contact fields and keeps email left to right', () => {
    renderContact(<ContactForm />, 'fa')
    expect(screen.getByRole('form', { name: 'فرم تماس با PRISM4' })).toBeDefined()
    expect(screen.getByLabelText('ایمیل').getAttribute('dir')).toBe('ltr')
    fireEvent.click(screen.getByRole('button', { name: 'ارسال پیام' }))
    expect(screen.getByLabelText('نام و نام خانوادگی').getAttribute('aria-invalid')).toBe('true')
    expect(document.activeElement).toBe(screen.getByLabelText('نام و نام خانوادگی'))
  })

  it('calls an explicitly provided submit handler only after validation', async () => {
    const onSubmit = vi.fn(async () => {})
    renderContact(<ContactForm onSubmit={onSubmit} />)
    const submit = screen.getByRole('button', { name: 'Send Message' })
    fireEvent.click(submit)
    expect(onSubmit).not.toHaveBeenCalled()
    fireEvent.change(screen.getByLabelText('Full name'), { target: { value: 'PRISM4' } })
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'test@example.com' } })
    fireEvent.change(screen.getByLabelText('Subject'), { target: { value: 'Architecture' } })
    fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'This is a test message.' } })
    fireEvent.click(submit)
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Your message was sent successfully.'))
    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'PRISM4',
      email: 'test@example.com',
      subject: 'Architecture',
      message: 'This is a test message.',
    })
  })
})
