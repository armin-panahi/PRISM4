// @vitest-environment jsdom
import type { ReactNode } from 'react'

vi.mock('../config/contact', () => ({
  FORMSPREE_ENDPOINT: 'https://formspree.io/f/test123',
}))
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { DesignProviders } from '../../../shared/prism-design/layouts/DesignProviders'
import ContactForm from '../components/ContactForm'
import { FORMSPREE_ENDPOINT } from '../config/contact'
import { mockMatchMedia } from '../hooks/mockMatchMedia'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'

function renderContact(children: ReactNode, locale = 'en') {
  window.localStorage.setItem('prism4-lang', locale)
  return render(
    <MemoryRouter>
      <DesignProviders>{children}</DesignProviders>
    </MemoryRouter>,
  )
}

function LocaleToggle() {
  const { locale, setLocale } = useI18n()

  return (
    <button type="button" onClick={() => setLocale(locale === 'fa' ? 'en' : 'fa')}>
      Toggle locale
    </button>
  )
}

function fillForm(overrides: Partial<{ name: string; email: string; subject: string; message: string }> = {}, locale = 'en') {
  const values = {
    name: 'Arman',
    email: 'arman@example.com',
    subject: 'Contact form test',
    message: 'This is a sufficiently long test message.',
    ...overrides,
  }

  const labels =
    locale === 'fa' ? { name: 'نام و نام خانوادگی', email: 'ایمیل', subject: 'موضوع پیام', message: 'متن پیام' } : { name: 'Full name', email: 'Email', subject: 'Subject', message: 'Message' }

  fireEvent.change(screen.getByLabelText(labels.name), { target: { value: values.name } })
  fireEvent.change(screen.getByLabelText(labels.email), { target: { value: values.email } })
  fireEvent.change(screen.getByLabelText(labels.subject), { target: { value: values.subject } })
  fireEvent.change(screen.getByLabelText(labels.message), { target: { value: values.message } })
  return values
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
  it('validates fields and submits to the mocked Formspree endpoint with loading and success states', async () => {
    let resolveFetch!: (value: Response) => void
    const fetchMock = vi.fn<typeof fetch>(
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
    expect(name.getAttribute('aria-describedby')).toBe('name-error')
    expect(screen.getByText('Enter your name.')).toBeDefined()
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

    const requestOptions = fetchMock.mock.calls[0]?.[1] as RequestInit | undefined
    expect(requestOptions?.body).toBeInstanceOf(FormData)
    const submittedData = requestOptions?.body as FormData
    expect(submittedData.get('name')).toBe('Nima')
    expect(submittedData.get('email')).toBe('nima@example.com')
    expect(submittedData.get('subject')).toBe('Project collaboration')
    expect(submittedData.get('message')).toBe('Hello team, let us collaborate on a UI build.')

    const busyButton = screen.getByRole('button', { name: /Sending/ }) as HTMLButtonElement
    expect(busyButton.disabled).toBe(true)
    expect(form.getAttribute('aria-busy')).toBe('true')

    resolveFetch({
      ok: true,
      json: async () => ({ ok: true }),
    } as Response)

    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Your message was submitted successfully.'))
    expect(name.value).toBe('')
  })

  it('preserves user input, displays server field errors, and allows retry when Formspree fails', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: false,
        status: 400,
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

    await waitFor(() => expect(screen.getByRole('alert').textContent).toContain('submitted data is invalid'))
    expect(email.getAttribute('aria-invalid')).toBe('true')
    expect(screen.getByText('The submitted email is invalid. Please check it.')).toBeDefined()
    expect(name.value).toBe('Arman')
    expect(email.value).toBe('arman@example.com')
    expect(subject.value).toBe('Design feedback')
    expect(message.value).toBe('Checking Formspree error preservation and retry.')

    fireEvent.click(screen.getByRole('button', { name: 'Try Again' }))
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Your message was submitted successfully.'))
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
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Your message was submitted successfully.'))
    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(onSubmit).toHaveBeenCalledWith({
      name: 'PRISM4',
      email: 'test@example.com',
      subject: 'Architecture',
      message: 'This is a test message.',
    })
  })

  // ─────────────────────────────────────────────────────────────
  // 10. NEW — Enter-key repeated submissions only fire once
  // ─────────────────────────────────────────────────────────────
  it('prevents duplicate submissions when Enter is pressed repeatedly', async () => {
    let resolveFetch!: (value: Response) => void
    const fetchMock = vi.fn(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve
        }),
    )
    vi.stubGlobal('fetch', fetchMock)

    renderContact(<ContactForm />)
    fillForm()

    const form = screen.getByRole('form', { name: 'PRISM4 contact form' })
    fireEvent.submit(form)
    fireEvent.submit(form)
    fireEvent.submit(form)

    expect(fetchMock).toHaveBeenCalledTimes(1)

    resolveFetch({ ok: true, json: async () => ({ ok: true }) } as Response)
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Your message was submitted successfully.'))
  })

  it('prevents duplicate submissions from repeated submit-button clicks', async () => {
    let resolveFetch!: (value: Response) => void
    const fetchMock = vi.fn(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve
        }),
    )
    vi.stubGlobal('fetch', fetchMock)
    renderContact(<ContactForm />)
    fillForm()
    const submit = screen.getByRole('button', { name: 'Send Message' })
    fireEvent.click(submit)
    fireEvent.click(submit)
    fireEvent.click(submit)
    expect(fetchMock).toHaveBeenCalledTimes(1)
    resolveFetch({ ok: true, json: async () => ({ ok: true }) } as Response)
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Your message was submitted successfully.'))
  })
})

it('normalizes all text fields before invoking the submit handler', async () => {
  const onSubmit = vi.fn(async () => {})
  renderContact(<ContactForm onSubmit={onSubmit} />)
  fillForm({
    name: '  Arman  ',
    email: '  arman@example.com  ',
    subject: '  Project inquiry  ',
    message: '  A message with enough characters.  ',
  })
  fireEvent.click(screen.getByRole('button', { name: 'Send Message' }))
  await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1))
  expect(onSubmit).toHaveBeenCalledWith({
    name: 'Arman',
    email: 'arman@example.com',
    subject: 'Project inquiry',
    message: 'A message with enough characters.',
  })
})

it('preserves values after a network rejection and permits retry', async () => {
  const fetchMock = vi
    .fn()
    .mockRejectedValueOnce(new TypeError('Failed to fetch'))
    .mockResolvedValueOnce({ ok: true, json: async () => ({ ok: true }) } as Response)
  vi.stubGlobal('fetch', fetchMock)
  renderContact(<ContactForm />)
  fillForm()
  fireEvent.click(screen.getByRole('button', { name: 'Send Message' }))
  await waitFor(() => expect(screen.getByRole('alert').textContent).toContain('Network error'))
  expect((screen.getByLabelText('Full name') as HTMLInputElement).value).toBe('Arman')
  fireEvent.click(screen.getByRole('button', { name: 'Try Again' }))
  await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Your message was submitted successfully.'))
  expect(fetchMock).toHaveBeenCalledTimes(2)
})

it.each([
  [400, 'submitted data is invalid'],
  [403, 'Access to this form is restricted'],
  [429, 'Too many requests'],
  [500, 'Server error'],
  [503, 'temporarily unavailable'],
] as const)('shows a useful message for HTTP %s and allows retry', async (status, expectedMessage) => {
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce({ ok: false, status, json: async () => ({}) } as Response)
    .mockResolvedValueOnce({ ok: true, json: async () => ({ ok: true }) } as Response)
  vi.stubGlobal('fetch', fetchMock)
  renderContact(<ContactForm />)
  fillForm()
  fireEvent.click(screen.getByRole('button', { name: 'Send Message' }))
  await waitFor(() => expect(screen.getByRole('alert').textContent).toContain(expectedMessage))
  expect((screen.getByLabelText('Email') as HTMLInputElement).value).toBe('arman@example.com')
  fireEvent.click(screen.getByRole('button', { name: 'Try Again' }))
  await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Your message was submitted successfully.'))
  expect(fetchMock).toHaveBeenCalledTimes(2)
})

it('resets values and errors after success and allows a new message', async () => {
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce({ ok: true, json: async () => ({ ok: true }) } as Response)
    .mockResolvedValueOnce({ ok: true, json: async () => ({ ok: true }) } as Response)
  vi.stubGlobal('fetch', fetchMock)
  renderContact(<ContactForm />)
  fillForm()
  fireEvent.click(screen.getByRole('button', { name: 'Send Message' }))
  await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Your message was submitted successfully.'))
  expect(document.activeElement).toBe(screen.getByLabelText('Full name'))
  fireEvent.click(screen.getByRole('button', { name: 'Send another message' }))
  expect((screen.getByLabelText('Full name') as HTMLInputElement).value).toBe('')
  expect((screen.getByLabelText('Email') as HTMLInputElement).value).toBe('')
  fillForm({ name: 'Nima', email: 'nima@example.com' })
  fireEvent.click(screen.getByRole('button', { name: 'Send Message' }))
  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(2))
  await waitFor(() => expect(screen.getByRole('status').textContent).toContain('Your message was submitted successfully.'))
})

it('handles a non-JSON HTTP error without crashing or clearing the form', async () => {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: false,
    status: 500,
    json: async () => {
      throw new SyntaxError('Invalid JSON')
    },
  } as unknown as Response)

  vi.stubGlobal('fetch', fetchMock)
  renderContact(<ContactForm />)
  fillForm()

  fireEvent.click(screen.getByRole('button', { name: 'Send Message' }))

  await waitFor(() => {
    expect(screen.getByRole('alert').textContent).toContain('Server error')
  })

  expect((screen.getByLabelText('Full name') as HTMLInputElement).value).toBe('Arman')
  expect(fetchMock).toHaveBeenCalledTimes(1)
})

it('ignores malformed server field-error entries without crashing', async () => {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: false,
    status: 400,
    json: async () => ({
      errors: [null, 'invalid entry', 42, { field: 'email' }],
    }),
  } as unknown as Response)

  vi.stubGlobal('fetch', fetchMock)
  renderContact(<ContactForm />)
  fillForm()

  fireEvent.click(screen.getByRole('button', { name: 'Send Message' }))

  await waitFor(() => {
    expect(screen.getByText('The submitted email is invalid. Please check it.')).toBeDefined()
  })

  expect((screen.getByLabelText('Email') as HTMLInputElement).value).toBe('arman@example.com')
  expect(fetchMock).toHaveBeenCalledTimes(1)
})

it('accepts a successful HTTP response even when its optional body is not JSON', async () => {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => {
      throw new SyntaxError('Invalid JSON')
    },
  } as unknown as Response)

  vi.stubGlobal('fetch', fetchMock)
  renderContact(<ContactForm />)
  fillForm()

  fireEvent.click(screen.getByRole('button', { name: 'Send Message' }))

  await waitFor(() => {
    expect(screen.getByRole('status').textContent).toContain('Your message was submitted successfully.')
  })

  expect((screen.getByLabelText('Full name') as HTMLInputElement).value).toBe('')
  expect(fetchMock).toHaveBeenCalledTimes(1)
})

it('localizes Formspree field errors in Persian instead of exposing raw server text', async () => {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: false,
    status: 400,
    json: async () => ({
      errors: [{ field: 'email', message: 'Raw English provider message' }],
    }),
  } as unknown as Response)

  vi.stubGlobal('fetch', fetchMock)
  renderContact(<ContactForm />, 'fa')
  fillForm(
    {
      name: 'آرمان',
      email: 'arman@example.com',
      subject: 'همکاری فنی',
      message: 'این یک پیام آزمایشی معتبر برای فرم تماس است.',
    },
    'fa',
  )

  fireEvent.click(screen.getByRole('button', { name: 'ارسال پیام' }))

  await waitFor(() => {
    expect(screen.getByText('ایمیل واردشده معتبر نیست. لطفاً ایمیل خود را بررسی کنید.')).toBeDefined()
  })

  expect(screen.queryByText('Raw English provider message')).toBeNull()
})

it('updates server field and form errors when the user changes locale', async () => {
  const fetchMock = vi.fn().mockResolvedValue({
    ok: false,
    status: 400,
    json: async () => ({
      errors: [{ field: 'email', message: 'Raw provider message' }],
    }),
  } as unknown as Response)

  vi.stubGlobal('fetch', fetchMock)
  renderContact(
    <>
      <ContactForm />
      <LocaleToggle />
    </>,
    'fa',
  )
  fillForm(
    {
      name: 'آرمان',
      email: 'arman@example.com',
      subject: 'همکاری فنی',
      message: 'این یک پیام معتبر برای آزمون تغییر زبان فرم است.',
    },
    'fa',
  )

  fireEvent.click(screen.getByRole('button', { name: 'ارسال پیام' }))

  await waitFor(() => {
    expect(screen.getByText('ایمیل واردشده معتبر نیست. لطفاً ایمیل خود را بررسی کنید.')).toBeDefined()
    expect(screen.getByRole('alert').textContent).toContain('اطلاعات ارسال‌شده نامعتبر است')
  })

  fireEvent.click(screen.getByRole('button', { name: 'Toggle locale' }))

  expect(screen.getByText('The submitted email is invalid. Please check it.')).toBeDefined()
  expect(screen.getByRole('alert').textContent).toContain('The submitted data is invalid')
  expect(screen.queryByText('Raw provider message')).toBeNull()
})
