import type { ReactNode } from 'react'
import { I18nContext } from '../shared/prism-design/hooks/useI18n'
import { dictionaries, directionOf, type Locale } from '../shared/prism-design/i18n'

export function LocaleProvider({ children, value }: { children: ReactNode; value: Locale }) {
  return <I18nContext.Provider value={{ locale: value, dir: directionOf(value), t: dictionaries[value], setLocale() {}, toggleLocale() {} }}>{children}</I18nContext.Provider>
}
