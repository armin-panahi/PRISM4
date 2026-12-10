import { useCallback, useLayoutEffect, useMemo, useState, type ReactNode } from 'react'
import { LazyMotion, MotionConfig, domMax } from 'motion/react'
import { readPreference, writePreference } from '../../layouts/preferences'
import { dictionaries, directionOf, DEFAULT_LOCALE, LOCALE_STORAGE_KEY, isLocale, type Locale } from '../i18n'
import { I18nContext } from '../hooks/useI18n'
import { ThemeContext } from '../hooks/useTheme'
import type { Theme } from '../utils/theme'

export function DesignProviders({ children, initialLocale }: { children: ReactNode; initialLocale?: Locale | undefined }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const stored = readPreference(LOCALE_STORAGE_KEY)
    return initialLocale ?? (isLocale(stored) ? stored : DEFAULT_LOCALE)
  })
  const [theme, setThemeState] = useState<Theme>(() => (readPreference('prism4-theme') === 'light' ? 'light' : 'dark'))

  const setLocale = useCallback((next: Locale) => {
    writePreference(LOCALE_STORAGE_KEY, next)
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
    <I18nContext.Provider value={language}>
      <ThemeContext.Provider value={appearance}>
        <MotionConfig reducedMotion="user">
          <LazyMotion features={domMax}>{children}</LazyMotion>
        </MotionConfig>
      </ThemeContext.Provider>
    </I18nContext.Provider>
  )
}
