import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router'
import { useEnglish } from '../layouts/language'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  const english = useEnglish()
  const navigate = useNavigate()
  const canGoBack = typeof window !== 'undefined' && typeof window.history.state?.idx === 'number' && window.history.state.idx > 0
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <section className={styles.page} data-page="not-found" aria-labelledby="page-title" lang={english ? 'en' : 'fa'} dir={english ? 'ltr' : 'rtl'}>
      <div className={styles.art} aria-hidden="true">
        {english ? '404' : '۴۰۴'}
      </div>

      <div className={styles.content}>
        <h1 id="page-title" ref={headingRef} tabIndex={-1} data-document-title={english ? 'Page Not Found | PRISM4' : 'صفحه پیدا نشد | PRISM4'}>
          {english ? 'Page Not Found' : 'صفحه پیدا نشد'}
        </h1>

        <p className={styles.description}>{english ? "The page you're looking for may have moved or no longer exists." : 'این صفحه پیدا نشد؛ شاید آدرس تغییر کرده باشد.'}</p>

        <div className={styles.actions}>
          <Link className={styles.primary} to="/">
            {english ? 'Back to Home' : 'بازگشت به خانه'}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 5-7 7 7 7M3 12h18" />
            </svg>
          </Link>

          {canGoBack && (
            <button className={styles.secondary} type="button" onClick={() => navigate(-1)}>
              {english ? 'Go Back' : 'بازگشت به صفحه قبل'}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
