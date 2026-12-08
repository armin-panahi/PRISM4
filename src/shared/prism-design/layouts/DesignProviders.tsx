import { useCallback, useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import { LazyMotion, MotionConfig, domMax } from 'motion/react'
import { LanguageContext } from '../../layouts/language'
import { readPreference, writePreference } from '../../layouts/preferences'
import { dictionaries, directionOf, type Locale } from '../i18n'
import { I18nContext } from '../hooks/useI18n'
import { ThemeContext } from '../hooks/useTheme'
import type { Theme } from '../utils/theme'

export function DesignProviders({ children, initialLocale }: { children: ReactNode; initialLocale?: Locale }) {
  const [locale, setLocaleState] = useState<Locale>(() => initialLocale ?? (readPreference('prism4-lang') === 'en' ? 'en' : 'fa'))
  const [theme, setThemeState] = useState<Theme>(() => (readPreference('prism4-theme') === 'light' ? 'light' : 'dark'))

  const setLocale = useCallback((next: Locale) => {
    writePreference('prism4-lang', next)
    setLocaleState(next)
  }, [])
  const toggleLocale = useCallback(() => setLocale(locale === 'fa' ? 'en' : 'fa'), [locale, setLocale])
  const setTheme = useCallback((next: Theme) => {
    writePreference('prism4-theme', next)
    setThemeState(next)
  }, [])
  const toggleTheme = useCallback(() => setTheme(theme === 'dark' ? 'light' : 'dark'), [theme, setTheme])

  useLayoutEffect(() => {
    const root = document.documentElement
    root.lang = locale
    root.dir = directionOf(locale)
    root.classList.toggle('dark', theme === 'dark')
    root.style.colorScheme = theme
  }, [locale, theme])

  const language = useMemo(() => ({ locale, dir: directionOf(locale), t: dictionaries[locale], setLocale, toggleLocale }), [locale, setLocale, toggleLocale])
  const appearance = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, setTheme, toggleTheme])

  return (
    <LanguageContext.Provider value={locale}>
      <I18nContext.Provider value={language}>
        <ThemeContext.Provider value={appearance}>
          <MotionConfig reducedMotion="user">
            <LazyMotion features={domMax}>{children}</LazyMotion>
          </MotionConfig>
        </ThemeContext.Provider>
      </I18nContext.Provider>
    </LanguageContext.Provider>
  )
}
