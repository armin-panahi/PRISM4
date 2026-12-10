import { lazy, Suspense, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import type { ContactSubmission } from '../services/submitContact'
import styles from './Contact.module.css'
import { CONTACT_FIELDS, validateContact, type ContactErrors, type ContactField, type ContactValues } from '../utils/contactValidation'

type Status = 'idle' | 'validated' | 'sending' | 'sent' | 'error'

const EMPTY: ContactValues = { name: '', email: '', message: '' }
const FormStatus = lazy(() => import('./FormStatus'))

function Field({ id, label, error, children }: { id: string; label: string; error: string | undefined; children: ReactNode }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export default function ContactForm({ onSubmit }: { onSubmit?: (values: ContactSubmission) => Promise<void> }) {
  const { t } = useI18n()
  const f = t.contact.form
  const [values, setValues] = useState<ContactValues>(EMPTY)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const submittingRef = useRef(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const honeypotRef = useRef<HTMLInputElement>(null)
  const sending = status === 'sending'

  const update = (field: ContactField) => (event: { target: { value: string } }) => {
    if (submittingRef.current) return
    setValues((prev) => ({ ...prev, [field]: event.target.value }))
    if (errors[field])
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    if (status === 'validated' || status === 'sent' || status === 'error') setStatus('idle')
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (submittingRef.current || sending) return

    const found = validateContact(values)
    setErrors(found)
    const firstInvalid = CONTACT_FIELDS.find((field) => found[field])
    if (firstInvalid) {
      setStatus('idle')
      const invalidRef = { name: nameRef, email: emailRef, message: messageRef }[firstInvalid]
      invalidRef.current?.focus()
      return
    }

    if (!onSubmit) {
      setStatus('validated')
      return
    }

    const honeypot = honeypotRef.current?.value
    const payload = honeypot ? { ...values, _gotcha: honeypot } : values
    submittingRef.current = true
    setStatus('sending')
    try {
      await onSubmit(payload)
      setValues(EMPTY)
      if (honeypotRef.current) honeypotRef.current.value = ''
      setStatus('sent')
    } catch {
      setStatus('error')
    } finally {
      submittingRef.current = false
    }
  }

  const describe = (field: ContactField) => (errors[field] ? `${field}-error` : undefined)
  const message = (field: ContactField) => {
    const key = errors[field]
    return key ? f.errors[key] : undefined
  }

  return (
    <form noValidate onSubmit={handleSubmit} aria-label={f.label} aria-describedby={onSubmit ? undefined : 'contact-form-note'} aria-busy={sending} className={styles.form}>
      <Field id="name" label={f.name} error={message('name')}>
        <input
          ref={nameRef}
          id="name"
          name="name"
          type="text"
          dir="auto"
          autoComplete="name"
          required
          readOnly={sending}
          placeholder={f.namePlaceholder}
          value={values.name}
          onChange={update('name')}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describe('name')}
          className={styles.input}
        />
      </Field>
      <Field id="email" label={f.email} error={message('email')}>
        <input
          ref={emailRef}
          id="email"
          name="email"
          type="email"
          dir="ltr"
          autoComplete="email"
          required
          readOnly={sending}
          placeholder={f.emailPlaceholder}
          value={values.email}
          onChange={update('email')}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={describe('email')}
          className={styles.input}
        />
      </Field>
      <Field id="message" label={f.message} error={message('message')}>
        <textarea
          ref={messageRef}
          id="message"
          name="message"
          rows={4}
          dir="auto"
          required
          readOnly={sending}
          placeholder={f.messagePlaceholder}
          value={values.message}
          onChange={update('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describe('message')}
          className={`${styles.input} ${styles.textarea}`}
        />
      </Field>
      {onSubmit ? <input ref={honeypotRef} type="text" name="_gotcha" hidden tabIndex={-1} autoComplete="off" /> : null}

      <div className={styles.actions}>
        <Button type="submit" size="md" withArrow disabled={sending} className={styles.submit}>
          {sending ? f.sending : f.submit}
        </Button>
      </div>
      {!onSubmit ? (
        <p id="contact-form-note" className={styles.note}>
          {f.demoNote}
        </p>
      ) : null}
      <output aria-live="polite" className={styles.status}>
        {status === 'validated' ? <span>{f.demoResult}</span> : null}
        {status === 'sent' || status === 'error' ? (
          <Suspense fallback={<span className="text-fg">{status === 'sent' ? f.sentResult : f.error}</span>}>
            <FormStatus status={status} success={f.sentResult} error={f.error} />
          </Suspense>
        ) : null}
      </output>
    </form>
  )
}
