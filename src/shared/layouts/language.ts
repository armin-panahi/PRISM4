import { useContext } from 'react'
import { I18nContext } from '../prism-design/hooks/useI18n'
import { dictionaries, DEFAULT_LOCALE, directionOf } from '../prism-design/i18n'

export function useLocale() {
  return useContext(I18nContext)?.locale ?? DEFAULT_LOCALE
}

export function useDictionary() {
  const locale = useLocale()
  return { locale, dir: directionOf(locale), t: dictionaries[locale] }
}

export const useEnglish = () => useLocale() === 'en'
