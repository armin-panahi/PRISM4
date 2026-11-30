import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { LanguageContext } from './language'
import styles from './BlogShell.module.css'

const destinations = [
  ['/', 'خانه', 'Home'],
  ['/team', 'تیم', 'Team'],
  ['/projects', 'پروژه‌ها', 'Projects'],
  ['/blog', 'وبلاگ', 'Blog'],
  ['https://team-home-mvp1.vercel.app/#contact', 'تماس با ما', 'Contact'],
]
export function BlogShell({ children }: { children: ReactNode }) {
  const [en, setEn] = useState(
    () => localStorage.getItem('prism4-lang') === 'en',
  )
  const [light, setLight] = useState(
    () => localStorage.getItem('prism4-theme') === 'light',
  )
  const [open, setOpen] = useState(false)
  const links = destinations.map(([to, fa, english]) => (
    <Link
      key={to}
      to={to}
      onClick={() => setOpen(false)}
      aria-current={to === '/blog' ? 'location' : undefined}
    >
      {en ? english : fa}
    </Link>
  ))
  const brand = (
    <Link to="/" className={styles.brand} aria-label="PRISM4">
      <span aria-hidden="true">△</span>
      <b dir="ltr">
        PRISM<span>4</span>
      </b>
    </Link>
  )
  return (
    <LanguageContext.Provider value={en ? 'en' : 'fa'}>
      <div
        className={styles.shell}
        data-theme={light ? 'light' : 'dark'}
        lang={en ? 'en' : 'fa'}
        dir={en ? 'ltr' : 'rtl'}
        id="blog-top"
      >
        <a className="skip-link" href="#main-content">
          {en ? 'Skip to content' : 'رفتن به محتوای اصلی'}
        </a>
        <header className={styles.bar}>
          <div className={styles.row}>
            {brand}
            <nav
              id="blog-menu"
              aria-label={en ? 'Main navigation' : 'منوی اصلی'}
              data-open={open}
            >
              {links}
            </nav>
            <div className={styles.controls}>
              <button
                aria-label={en ? 'Light theme' : 'تم روشن'}
                aria-pressed={light}
                onClick={() => {
                  localStorage.setItem('prism4-theme', light ? 'dark' : 'light')
                  setLight(!light)
                }}
              >
                {light ? '☾' : '☼'}
              </button>
              <button
                aria-label={en ? 'تغییر زبان به فارسی' : 'Switch to English'}
                onClick={() => {
                  localStorage.setItem('prism4-lang', en ? 'fa' : 'en')
                  setEn(!en)
                }}
                dir="ltr"
              >
                <span className={styles.languages}>
                  <span className={en ? styles.activeLanguage : undefined}>
                    EN
                  </span>
                  <span>/</span>
                  <span className={en ? undefined : styles.activeLanguage}>
                    FA
                  </span>
                </span>
              </button>
              <a className={styles.join} href={destinations[4][0]}>
                {en ? 'Join our team →' : 'به تیم ما بپیوندید ←'}
              </a>
              <button
                className={styles.menu}
                aria-label={en ? 'Menu' : 'منو'}
                aria-expanded={open}
                aria-controls="blog-menu"
                onClick={() => setOpen(!open)}
              >
                ☰
              </button>
            </div>
          </div>
        </header>
        {children}
        <footer className={styles.footer}>
          {brand}
          <nav aria-label={en ? 'Footer navigation' : 'پیوندهای پایین صفحه'}>
            {links}
          </nav>
          <a href="#blog-top">{en ? 'Back to top ↑' : 'بازگشت به بالا ↑'}</a>
        </footer>
      </div>
    </LanguageContext.Provider>
  )
}
