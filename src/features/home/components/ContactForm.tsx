import { m } from 'motion/react'
import { useCallback, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { PRISM_SNAPPY_SPRING } from '../../../shared/prism-design/animations/presets'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { usePrefersReducedMotion } from '../../../shared/prism-design/hooks/useMediaQuery'
import { fmt, formatNumber } from '../../../shared/prism-design/i18n/index'
import { homeCopy } from '../data/homeCopy'
import pageStyles from '../pages/Home.module.css'
import { FORMSPREE_ENDPOINT } from '../config/contact'
import { CONTACT_FIELDS, CONTACT_LIMITS, validateContact, type ContactErrors, type ContactField, type ContactValues } from '../utils/contactValidation'
import styles from './Contact.module.css'
import FormStatus from './FormStatus'

type Status = 'idle' | 'sending' | 'sent' | 'error'
type ServerFieldErrors = Partial<Record<ContactField, string>>

interface FormspreeErrorItem {
  field?: string
  message?: string
}

interface FormspreeResponsePayload {
  ok?: boolean
  error?: string
  errors?: FormspreeErrorItem[]
}

interface ContactSubmitError extends Error {
  payload?: FormspreeResponsePayload
  status?: number
  unexpectedResponse?: boolean
}

const EMPTY: ContactValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function getHttpErrorMessage(status: number, locale: string): string {
  const isFa = locale === 'fa'

  const messages: Record<number, string> = {
    400: isFa ? 'اطلاعات ارسال‌شده نامعتبر است. لطفاً فیلدها را بررسی کنید.' : 'The submitted data is invalid. Please review the fields.',
    403: isFa ? 'دسترسی به این فرم محدود شده است. لطفاً بعداً تلاش کنید.' : 'Access to this form is restricted. Please try again later.',
    404: isFa ? 'سرویس فرم در دسترس نیست.' : 'The form service is unavailable.',
    422: isFa ? 'اطلاعات فرم قابل پردازش نیست. لطفاً مقادیر را بررسی کنید.' : 'The form data could not be processed. Please review the values.',
    429: isFa ? 'تعداد درخواست‌ها زیاد است. لطفاً چند دقیقه صبر کنید و دوباره تلاش کنید.' : 'Too many requests. Please wait a few minutes and try again.',
    500: isFa ? 'خطای سرور. لطفاً بعداً دوباره تلاش کنید.' : 'Server error. Please try again later.',
    503: isFa ? 'سرویس موقتاً در دسترس نیست. لطفاً دوباره تلاش کنید.' : 'The service is temporarily unavailable. Please try again.',
  }

  return messages[status] ?? (isFa ? 'ارسال پیام ناموفق بود. لطفاً دوباره تلاش کنید.' : 'Failed to send the message. Please try again.')
}

function getNetworkErrorMessage(locale: string): string {
  return locale === 'fa' ? 'خطای شبکه. اتصال اینترنت خود را بررسی کنید و دوباره تلاش کنید.' : 'Network error. Please check your internet connection and try again.'
}

function Field({ id, label, meta, error, children }: { id: string; label: string; meta?: string; error?: string; children: ReactNode }) {
  return (
    <div className={styles.field}>
      <div className={styles.labelRow}>
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
        {meta ? <span className={styles.charCount}>{meta}</span> : null}
      </div>
      {children}
      {error ? (
        <p id={`${id}-error`} className={styles.fieldError}>
          {error}
        </p>
      ) : null}
    </div>
  )
}

function normalizeContactValues(values: ContactValues): ContactValues {
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    subject: values.subject.trim(),
    message: values.message.trim(),
  }
}

/**
 * Formspree accepts a browser FormData payload.
 * Do not set Content-Type manually: the browser must add the multipart boundary.
 */
function getUnexpectedResponseMessage(locale: string): string {
  return locale === 'fa'
    ? 'پاسخ غیرمنتظره‌ای از سرویس فرم دریافت شد. لطفاً دوباره تلاش کنید.'
    : 'The form service returned an unexpected response. Please try again.'
}

/**
 * Formspree accepts FormData from browsers. Do not set Content-Type manually:
 * the browser must add the multipart boundary.
 */
async function submitToFormspree(
  values: ContactValues,
  locale: string,
): Promise<FormspreeResponsePayload> {
  const formData = new FormData()
  formData.append('name', values.name)
  formData.append('email', values.email)
  formData.append('subject', values.subject)
  formData.append('message', values.message)

  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
    },
    body: formData,
  })

  let payload: FormspreeResponsePayload | null = null

  try {
    const result: unknown = await response.json()

    if (
      typeof result === 'object' &&
      result !== null &&
      !Array.isArray(result)
    ) {
      payload = result as FormspreeResponsePayload
    }
  } catch {
    // Invalid or non-JSON responses are handled below.
  }

  if (!response.ok) {
    const error = new Error(
      getHttpErrorMessage(response.status, locale),
    ) as ContactSubmitError

    error.payload = payload ?? undefined
    error.status = response.status
    throw error
  }

  // A resolved fetch is not proof of delivery. Formspree must explicitly
  // return { ok: true } before the form can be marked as sent.
  if (!payload || payload.ok !== true) {
    const error = new Error(
      getUnexpectedResponseMessage(locale),
    ) as ContactSubmitError

    error.payload = payload ?? undefined
    error.status = response.status
    error.unexpectedResponse = true
    throw error
  }

  return payload
}

export default function ContactForm({ onSubmit }: { onSubmit?: (values: ContactValues) => Promise<void> }) {
  const { locale } = useI18n()
  const reducedMotion = usePrefersReducedMotion()
  const f = homeCopy[locale].contact.form

  const [values, setValues] = useState<ContactValues>(EMPTY)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [serverErrors, setServerErrors] = useState<ServerFieldErrors>({})
  const [serverErrorMessage, setServerErrorMessage] = useState<string | null>(null)
  const [status, setStatus] = useState<Status>('idle')

  const submittingRef = useRef(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const subjectRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  const focusField = useCallback((field: ContactField) => {
    const refMap = {
      name: nameRef,
      email: emailRef,
      subject: subjectRef,
      message: messageRef,
    }

    refMap[field].current?.focus()
  }, [])

  const update = (field: ContactField) => (event: { target: { value: string } }) => {
    setValues((previous) => ({
      ...previous,
      [field]: event.target.value,
    }))

    if (errors[field]) {
      setErrors((previous) => ({ ...previous, [field]: undefined }))
    }

    if (serverErrors[field]) {
      setServerErrors((previous) => ({
        ...previous,
        [field]: undefined,
      }))
    }

    if (status === 'sent' || status === 'error') {
      setStatus('idle')
      setServerErrorMessage(null)
    }
  }

  const executeSubmit = async () => {
    if (submittingRef.current) return

    const normalizedValues = normalizeContactValues(values)
    const found = validateContact(normalizedValues)

    setErrors(found)
    setServerErrors({})
    setServerErrorMessage(null)

    const firstInvalid = CONTACT_FIELDS.find((field) => found[field])

    if (firstInvalid) {
      focusField(firstInvalid)
      return
    }

    submittingRef.current = true
    setStatus('sending')

    try {
      if (onSubmit) {
        await onSubmit(normalizedValues)
      } else {
        await submitToFormspree(normalizedValues, locale)
      }

      setValues(EMPTY)
      setErrors({})
      setServerErrors({})
      setStatus('sent')

      requestAnimationFrame(() => nameRef.current?.focus())
    } catch (err) {
      if (err instanceof TypeError || (err instanceof Error && err.name === 'TypeError')) {
        setServerErrorMessage(getNetworkErrorMessage(locale))
        setStatus('error')
        return
      }

      const submitError = err as ContactSubmitError | null
      const payload = submitError?.payload
      const httpStatus = submitError?.status

      if (payload?.errors && Array.isArray(payload.errors)) {
        const mapped: ServerFieldErrors = {}

        for (const item of payload.errors) {
          if (item.field && CONTACT_FIELDS.includes(item.field as ContactField)) {
            const field = item.field as ContactField
            mapped[field] = f.serverFieldErrors[field]
          }
        }

        setServerErrors(mapped)

        const firstServerInvalid = CONTACT_FIELDS.find((field) => mapped[field])

        if (firstServerInvalid) {
          focusField(firstServerInvalid)
        }
      }

      if (submitError?.unexpectedResponse) {
        setServerErrorMessage(getUnexpectedResponseMessage(locale))
      } else if (httpStatus && httpStatus >= 400) {
        setServerErrorMessage(getHttpErrorMessage(httpStatus, locale))
      } else {
        setServerErrorMessage(
          locale === 'fa'
            ? 'ارسال پیام ناموفق بود. لطفاً دوباره تلاش کنید.'
            : 'Failed to send the message. Please try again.',
        )
      }

      setStatus('error')
    } finally {
      submittingRef.current = false
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    void executeSubmit()
  }

  const handleReset = () => {
    setValues(EMPTY)
    setErrors({})
    setServerErrors({})
    setServerErrorMessage(null)
    setStatus('idle')

    requestAnimationFrame(() => nameRef.current?.focus())
  }

  const fieldError = (field: ContactField) => {
    const key = errors[field]
    return (key ? f.errors[key] : undefined) ?? serverErrors[field]
  }

  const describe = (field: ContactField) => (fieldError(field) ? `${field}-error` : undefined)

  const charCountLabel = fmt(f.charCount, {
    count: formatNumber(values.message.trim().length, locale),
  })

  return (
    <form action={FORMSPREE_ENDPOINT} method="POST" encType="multipart/form-data" noValidate onSubmit={handleSubmit} aria-label={f.label} aria-busy={status === 'sending'} className={styles.form}>
      <div className={styles.rowTwo}>
        <Field id="name" label={f.name} error={fieldError('name')}>
          <input
            ref={nameRef}
            id="name"
            name="name"
            type="text"
            maxLength={CONTACT_LIMITS.name}
            dir="auto"
            autoComplete="name"
            required
            disabled={status === 'sending'}
            placeholder={f.namePlaceholder}
            value={values.name}
            onChange={update('name')}
            aria-invalid={Boolean(fieldError('name'))}
            aria-describedby={describe('name')}
            className={styles.input}
          />
        </Field>

        <Field id="email" label={f.email} error={fieldError('email')}>
          <input
            ref={emailRef}
            id="email"
            name="email"
            type="email"
            maxLength={CONTACT_LIMITS.email}
            dir="ltr"
            autoComplete="email"
            required
            disabled={status === 'sending'}
            placeholder={f.emailPlaceholder}
            value={values.email}
            onChange={update('email')}
            aria-invalid={Boolean(fieldError('email'))}
            aria-describedby={describe('email')}
            className={styles.input}
          />
        </Field>
      </div>

      <Field id="subject" label={f.subject} error={fieldError('subject')}>
        <input
          ref={subjectRef}
          id="subject"
          name="subject"
          type="text"
          minLength={3}
          maxLength={CONTACT_LIMITS.subject}
          dir="auto"
          required
          disabled={status === 'sending'}
          placeholder={f.subjectPlaceholder}
          value={values.subject}
          onChange={update('subject')}
          aria-invalid={Boolean(fieldError('subject'))}
          aria-describedby={describe('subject')}
          className={styles.input}
        />
      </Field>

      <Field id="message" label={f.message} meta={charCountLabel} error={fieldError('message')}>
        <textarea
          ref={messageRef}
          id="message"
          name="message"
          rows={3}
          minLength={10}
          maxLength={CONTACT_LIMITS.message}
          dir="auto"
          required
          disabled={status === 'sending'}
          placeholder={f.messagePlaceholder}
          value={values.message}
          onChange={update('message')}
          aria-invalid={Boolean(fieldError('message'))}
          aria-describedby={describe('message')}
          className={`${styles.input} ${styles.textarea}`}
        />
      </Field>

      <div className={styles.actions}>
        <m.div
          whileHover={!reducedMotion && status !== 'sending' ? { y: -1 } : undefined}
          whileTap={!reducedMotion && status !== 'sending' ? { scale: 0.98 } : undefined}
          transition={PRISM_SNAPPY_SPRING}
          className="max-[420px]:w-full"
        >
          <Button type="submit" size="md" withArrow={status !== 'sending'} disabled={status === 'sending'} className={`${styles.submit} ${pageStyles.gradientPrimaryBtn}`}>
            {status === 'sending' ? (
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className={pageStyles.spinner} />
                <span>{f.sending}</span>
              </span>
            ) : (
              f.submit
            )}
          </Button>
        </m.div>
      </div>

      <output aria-live="polite" className={styles.statusRegion}>
        <FormStatus
          status={status}
          successTitle={f.sentTitle}
          successBody={f.sentResult}
          errorTitle={f.errorTitle}
          errorBody={serverErrorMessage ?? f.error}
          retryLabel={f.retry}
          resetLabel={f.sendAnother}
          onRetry={() => void executeSubmit()}
          onReset={handleReset}
        />
      </output>
    </form>
  )
}
