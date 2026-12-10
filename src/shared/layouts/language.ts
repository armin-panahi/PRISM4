import { useContext } from 'react'
import { I18nContext } from '../prism-design/hooks/useI18n'
import {
  dictionaries,
  DEFAULT_LOCALE,
  directionOf,
  type Locale,
  type Direction,
  type Dictionary,
} from '../prism-design/i18n'

export function useLocale(): Locale {
  return useContext(I18nContext)?.locale ?? DEFAULT_LOCALE
}

export function useDictionary(): { locale: Locale; dir: Direction; t: Dictionary } {
  const locale = useLocale()
  return { locale, dir: directionOf(locale), t: dictionaries[locale] }
}

export const useEnglish = (): boolean => useLocale() === 'en'
