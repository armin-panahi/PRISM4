import { en } from './en'
import { fa } from './fa'
import type { Dictionary, Direction, Locale } from './types'

export type { Dictionary, Direction, Locale } from './types'
export { fmt, formatDate, formatNumber, formatYear } from './format'

export const DEFAULT_LOCALE: Locale = 'fa'
export const LOCALE_STORAGE_KEY = 'prism4-lang'

export const dictionaries: Record<Locale, Dictionary> = { fa, en }

export function isLocale(value: unknown): value is Locale {
  return value === 'fa' || value === 'en'
}

export function directionOf(locale: Locale): Direction {
  return locale === 'fa' ? 'rtl' : 'ltr'
}
