import { useEffect, useRef, type RefObject } from 'react'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { LazyBoundary } from '../../../shared/prism-design/components/ui/LazyBoundary'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { usePrefersReducedMotion } from '../../../shared/prism-design/hooks/useMediaQuery'
import { lazyWithRetry } from '../../../shared/prism-design/utils/lazyWithRetry'
import { useNearViewport } from '../hooks/useNearViewport'
import styles from './Contact.module.css'

const LiveContactForm = lazyWithRetry(() => import('./LiveContactForm'))

function focusContactInput(reducedMotion: boolean): boolean {
  const input = document.getElementById('name')
  if (!(input instanceof HTMLInputElement)) return false
  input.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' })
  input.focus({ preventScroll: true })
  return true
}

function ContactFormWithFocus({ focusRequestedRef, reducedMotion }: { focusRequestedRef: RefObject<boolean>; reducedMotion: boolean }) {
  useEffect(() => {
    if (focusRequestedRef.current && focusContactInput(reducedMotion)) {
      focusRequestedRef.current = false
    }
  }, [focusRequestedRef, reducedMotion])

  return <LiveContactForm />
}

export function ContactSection() {
  const { t, dir } = useI18n()
  const reducedMotion = usePrefersReducedMotion()
  const formPanelRef = useRef<HTMLDivElement>(null)
  const focusRequestedRef = useRef(false)
  const { ready, loadNow } = useNearViewport(formPanelRef)

  const focusContactForm = () => {
    if (!focusContactInput(reducedMotion)) {
      focusRequestedRef.current = true
      loadNow()
    }
  }

  return (
    <Section id="contact" labelledBy="contact-title" size="content" className="isolate">
      <Reveal kind="fadeUp" className="min-w-0">
        <div className={styles.panel} dir={dir}>
          <div className={styles.intro}>
            <h2 id="contact-title" className={styles.title}>
              {t.contact.titleLine1} <br />
              {t.contact.titleLine2}
            </h2>
            <p className={styles.description}>{t.contact.description}</p>
          </div>

          <div ref={formPanelRef} className={styles.formPanel}>
            {ready ? (
              <LazyBoundary fallback={<div className={styles.formPlaceholder} aria-hidden="true" />}>
                <ContactFormWithFocus focusRequestedRef={focusRequestedRef} reducedMotion={reducedMotion} />
              </LazyBoundary>
            ) : (
              <div className={styles.formPlaceholder}>
                <Button variant="secondary" size="md" onClick={focusContactForm}>
                  {t.contact.cta}
                </Button>
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
