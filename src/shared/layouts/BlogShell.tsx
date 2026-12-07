import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { LanguageContext } from './language'
import styles from './BlogShell.module.css'
import { readPreference, writePreference } from './preferences'

const destinations = [
  ['/', 'خانه', 'Home'],
  ['/team', 'تیم', 'Team'],
  ['/projects', 'پروژه‌ها', 'Projects'],
  ['/blog', 'مقالات', 'Articles'],
]
export function BlogShell({ children, initialEnglish }: { children: ReactNode; initialEnglish?: boolean }) {
  const [en, setEn] = useState(() => initialEnglish ?? readPreference('prism4-lang') === 'en')
  const [light, setLight] = useState(() => readPreference('prism4-theme') === 'light')
  const links = destinations.map(([to, fa, english]) => (
    <Link key={to} to={to} aria-current={to === '/blog' ? 'location' : undefined}>
      {en ? english : fa}
    </Link>
  ))
  const icons = [
    'M3 10 12 3l9 7v11h-6v-7H9v7H3z',
    'M15 21v-2a5 5 0 0 0-10 0v2 M10 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M18 5a4 4 0 0 1 0 7 M18 15a5 5 0 0 1 4 5',
    'M2 8l10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5',
    'M12 6Q8 3 2 5v15q6-2 10 1 4-3 10-1V5q-6-2-10 1v15',
    'M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20 M16 8l-3 6-5 2 3-6z',
  ]
  const brand = (
    <Link to="/" className={styles.brand} aria-label="PRISM4">
      <span className={styles.mark} aria-hidden="true" />
      <b dir="ltr">
        PRISM<span>4</span>
      </b>
    </Link>
  )
  return (
    <LanguageContext.Provider value={en ? 'en' : 'fa'}>
      <div className={styles.shell} data-theme={light ? 'light' : 'dark'} lang={en ? 'en' : 'fa'} dir={en ? 'ltr' : 'rtl'} id="blog-top">
        <a className="skip-link" href="#main-content">
          {en ? 'Skip to content' : 'رفتن به محتوای اصلی'}
        </a>
        <header className={styles.bar}>
          <div className={styles.row}>
            {brand}
            <div className={styles.controls}>
              <button
                data-action="theme"
                aria-label={en ? 'Light theme' : 'تم روشن'}
                aria-pressed={light}
                onClick={() => {
                  writePreference('prism4-theme', light ? 'dark' : 'light')
                  setLight(!light)
                }}
              >
                {light ? '☾' : '☼'}
              </button>
              <button
                data-action="language"
                aria-label={en ? 'EN / FA: Switch to Persian' : 'EN / FA: تغییر زبان به انگلیسی'}
                onClick={() => {
                  writePreference('prism4-lang', en ? 'fa' : 'en')
                  setEn(!en)
                }}
                dir="ltr"
              >
                {en ? 'FA' : 'EN'}
              </button>
            </div>
            <nav id="blog-menu" aria-label={en ? 'Main navigation' : 'منوی اصلی'}>
              {links}
            </nav>
          </div>
        </header>
        {children}
        <footer id="blog-about" className={styles.footer}>
          <div className={styles.footerIdentity}>
            {brand}
            <p>{en ? 'A four-person design and development team' : 'تیم چهارنفرهٔ طراحی و توسعه'}</p>
          </div>
          <nav aria-label={en ? 'Footer navigation' : 'پیوندهای پایین صفحه'}>{links}</nav>
          <a href="#blog-top">{en ? 'Back to top ↑' : 'بازگشت به بالا ↑'}</a>
        </footer>
        <nav className={styles.dock} aria-label={en ? 'Mobile navigation' : 'ناوبری موبایل'}>
          {[...destinations, ['#blog-about', 'درباره ما', 'About us']].map(([to, fa, english], index) => (
            <Link key={to} to={to} aria-current={to === '/blog' ? 'location' : undefined}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={icons[index]} />
              </svg>
              {en ? english : fa}
            </Link>
          ))}
        </nav>
      </div>
    </LanguageContext.Provider>
  )
}
