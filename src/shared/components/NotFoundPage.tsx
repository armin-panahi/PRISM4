import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  const navigate = useNavigate()
  // React Router starts direct entries at index zero, unlike history.length.
  const canGoBack = typeof window.history.state?.idx === 'number' && window.history.state.idx > 0
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <section className={styles.page} aria-labelledby="page-title" dir="rtl">
      <div className={styles.art} aria-hidden="true">
        <span>۴</span>
        <span className={styles.orbit}>
          <span className={styles.prism} />
        </span>
        <span>۴</span>
      </div>
      <div className={styles.content}>
        <p className={styles.eyebrow}>یک مسیر تازه پیدا کنیم</p>
        <h1
          id="page-title"
          ref={headingRef}
          tabIndex={-1}
          data-document-title="۴۰۴ — صفحه پیدا نشد | PRISM4"
        >
          صفحه پیدا نشد
        </h1>
        <p className={styles.description}>این صفحه پیدا نشد؛ شاید آدرس تغییر کرده باشد.</p>
        <div className={styles.actions}>
          <Link className={styles.primary} to="/">
            بازگشت به خانه
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 5-7 7 7 7M3 12h18" />
            </svg>
          </Link>
          {canGoBack && (
            <button className={styles.secondary} type="button" onClick={() => navigate(-1)}>
              بازگشت به صفحه قبل
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
