export interface ContactValues {
  name: string
  email: string
  subject: string
  message: string
}

export const CONTACT_LIMITS = {
  name: 80,
  email: 254,
  subject: 120,
  message: 2000,
} as const

export type ContactField = keyof ContactValues
export type ContactErrorKey =
  | 'nameRequired'
  | 'nameTooLong'
  | 'emailRequired'
  | 'emailInvalid'
  | 'emailTooLong'
  | 'subjectRequired'
  | 'subjectShort'
  | 'subjectTooLong'
  | 'messageShort'
  | 'messageTooLong'
export type ContactErrors = Partial<Record<ContactField, ContactErrorKey>>

export const CONTACT_FIELDS: ContactField[] = ['name', 'email', 'subject', 'message']

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}

  const name = values.name.trim()
  const email = values.email.trim()
  const subject = values.subject.trim()
  const message = values.message.trim()

  if (!name) errors.name = 'nameRequired'
  else if (name.length > CONTACT_LIMITS.name) errors.name = 'nameTooLong'

  if (!email) errors.email = 'emailRequired'
  else if (email.length > CONTACT_LIMITS.email) errors.email = 'emailTooLong'
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'emailInvalid'

  if (!subject) errors.subject = 'subjectRequired'
  else if (subject.length < 3) errors.subject = 'subjectShort'
  else if (subject.length > CONTACT_LIMITS.subject) errors.subject = 'subjectTooLong'

  if (message.length < 10) errors.message = 'messageShort'
  else if (message.length > CONTACT_LIMITS.message) errors.message = 'messageTooLong'

  return errors
}
