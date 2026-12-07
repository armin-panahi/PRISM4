import { lazy, Suspense, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { useI18n } from '@/shared/hooks/useI18n';
import { cn } from '@/shared/utils/cn';
import {
  CONTACT_FIELDS,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from '../utils/contactValidation';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const EMPTY: ContactValues = { name: '', email: '', message: '' };
const FormStatus = lazy(() => import('./FormStatus'));

async function validateDemoSubmit(): Promise<void> {
  return Promise.resolve();
}

const inputClass =
  'w-full rounded-t-lg border-0 border-b-2 border-line-strong bg-fg/[0.025] px-3.5 text-fg transition-[border-color,background-color] hover:border-fg-subtle focus-visible:border-accent focus-visible:bg-fg/[0.045] aria-[invalid=true]:border-red-500';

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-fg-muted mb-1 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export default function ContactForm({
  onSubmit = validateDemoSubmit,
}: {
  onSubmit?: (values: ContactValues) => Promise<void>;
}) {
  const { t } = useI18n();
  const f = t.contact.form;
  const [values, setValues] = useState<ContactValues>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const submittingRef = useRef(false);
  const refs = {
    name: useRef<HTMLInputElement>(null),
    email: useRef<HTMLInputElement>(null),
    message: useRef<HTMLTextAreaElement>(null),
  };

  const update = (field: ContactField) => (event: { target: { value: string } }) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (status === 'sent' || status === 'error') setStatus('idle');
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submittingRef.current || status === 'sending') return;

    const found = validateContact(values);
    setErrors(found);
    const firstInvalid = CONTACT_FIELDS.find((field) => found[field]);
    if (firstInvalid) {
      refs[firstInvalid].current?.focus();
      return;
    }

    submittingRef.current = true;
    setStatus('sending');
    try {
      await onSubmit(values);
      setStatus('sent');
    } catch {
      setStatus('error');
    } finally {
      submittingRef.current = false;
    }
  };

  const describe = (field: ContactField) =>
    errors[field] ? `${field}-error` : undefined;
  const message = (field: ContactField) => {
    const key = errors[field];
    return key ? f.errors[key] : undefined;
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-label={f.label}
      className="grid w-full min-w-0 gap-6 sm:gap-7"
    >
      <div className="border-line/80 bg-surface/55 rounded-control border px-4 py-3">
        <p className="text-accent-text text-xs font-semibold">{f.demoTitle}</p>
        <p className="text-fg-muted mt-1 text-xs leading-relaxed sm:text-sm">
          {f.demoNote}
        </p>
      </div>

      <Field id="name" label={f.name} error={message('name')}>
        <input
          ref={refs.name}
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          placeholder={f.namePlaceholder}
          value={values.name}
          onChange={update('name')}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={describe('name')}
          className={cn(inputClass, 'h-12')}
        />
      </Field>
      <Field id="email" label={f.email} error={message('email')}>
        <input
          ref={refs.email}
          id="email"
          name="email"
          type="email"
          dir="ltr"
          autoComplete="email"
          required
          placeholder={f.emailPlaceholder}
          value={values.email}
          onChange={update('email')}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={describe('email')}
          className={cn(inputClass, 'h-12 text-start')}
        />
      </Field>
      <Field id="message" label={f.message} error={message('message')}>
        <textarea
          ref={refs.message}
          id="message"
          name="message"
          rows={4}
          required
          placeholder={f.messagePlaceholder}
          value={values.message}
          onChange={update('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describe('message')}
          className={cn(inputClass, 'min-h-28 resize-y py-3')}
        />
      </Field>

      <div className="grid gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <Button
            type="submit"
            size="lg"
            withArrow
            disabled={status === 'sending'}
            className="w-full min-[400px]:w-auto"
          >
            {status === 'sending' ? f.sending : f.submit}
          </Button>
        </div>
        <output aria-live="polite" className="block min-h-6 text-sm">
          {status === 'sent' || status === 'error' ? (
            <Suspense
              fallback={
                <span className="text-fg">
                  {status === 'sent' ? f.demoResult : f.error}
                </span>
              }
            >
              <FormStatus status={status} success={f.demoResult} error={f.error} />
            </Suspense>
          ) : null}
        </output>
      </div>
    </form>
  );
}
