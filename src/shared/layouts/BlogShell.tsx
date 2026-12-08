import type { ReactNode } from 'react'
import { useEnglish } from './language'
import { useTheme } from '../prism-design/hooks/useTheme'
import styles from './BlogShell.module.css'

/** Retains the blog's feature-specific surface; global navigation is provided by SiteLayout. */
export function BlogShell({ children }: { children: ReactNode }) {
  const english = useEnglish()
  const { theme } = useTheme()
  return (
    <div className={styles.shell} data-theme={theme} lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'} id="blog-top">
      {children}
    </div>
  )
}
