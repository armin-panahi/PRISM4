import { m } from 'motion/react'
import { useEffect, useRef, type RefObject } from 'react'
import { PRISM_EASE } from '../../../shared/prism-design/animations/presets'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { LazyBoundary } from '../../../shared/prism-design/components/ui/LazyBoundary'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { usePrefersReducedMotion } from '../../../shared/prism-design/hooks/useMediaQuery'
import { formatNumber } from '../../../shared/prism-design/i18n/index'
import { lazyWithRetry } from '../../../shared/prism-design/utils/lazyWithRetry'
import { homeCopy } from '../data/homeCopy'
import { useNearViewport } from '../hooks/useNearViewport'
import pageStyles from '../pages/Home.module.css'
import styles from './Contact.module.css'

const ContactForm = lazyWithRetry(() => import('./ContactForm'))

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

  return (
    <m.div initial={reducedMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, ease: PRISM_EASE }}>
      <ContactForm />
    </m.div>
  )
}

export function ContactSection() {
  const { dir, locale } = useI18n()
  const copy = homeCopy[locale].contact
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
    <Section id="contact" labelledBy="contact-title" size="page" className="isolate overflow-x-clip">
      <div aria-hidden="true" className={styles.contactAtmosphere} />

      <Reveal kind="fadeUp" className="min-w-0">
        <div className={styles.closingStage} dir={dir}>
          <span aria-hidden="true" className={`${pageStyles.spectralHairline} pointer-events-none absolute inset-x-0 top-0 opacity-85`} />

          {/* Architectural Wireframe Prism Silhouette Behind Closing Invitation */}
          <svg aria-hidden="true" viewBox="0 0 440 360" fill="none" className="pointer-events-none absolute -top-4 -start-8 -z-10 h-56 w-auto opacity-55 max-md:hidden rtl:-scale-x-100">
            <polygon points="210,18 402,328 18,328" stroke="var(--accent)" strokeOpacity="0.22" strokeWidth="1" />
            <line x1="210" y1="18" x2="210" y2="328" stroke="var(--prism-secondary)" strokeOpacity="0.18" strokeWidth="0.9" />
            <polygon points="210,152 292,292 128,292" stroke="var(--prism-gold)" strokeOpacity="0.22" strokeWidth="0.9" />
          </svg>

          <div className={styles.intro}>
            <p className={styles.eyebrow}>
              <span aria-hidden="true" className="border-accent/60 bg-accent/25 size-1.5 shrink-0 rotate-45 border" />
              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,var(--accent),var(--prism-secondary)_55%,var(--prism-gold))] rtl:bg-[linear-gradient(270deg,var(--accent),var(--prism-secondary)_55%,var(--prism-gold))]"
              />
              <span className={pageStyles.gradientTextAccent}>{copy.eyebrow}</span>
            </p>

            <h2 id="contact-title" className={styles.title}>
              {copy.titleLine1} <br />
              <span className="text-gradient">{copy.titleLine2}</span>
            </h2>
            <p className={styles.description}>{copy.description}</p>

            <ul className={styles.highlightsList}>
              {copy.highlights.map((item, idx) => (
                <li key={item} className={styles.highlightItem}>
                  <span className={styles.highlightMarker}>{formatNumber(idx + 1, locale, 2)}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div ref={formPanelRef} className={styles.formPanel}>
            <div className={styles.formShell}>
              <span aria-hidden="true" className={`${pageStyles.spectralHairline} pointer-events-none absolute inset-x-0 top-0 opacity-85`} />
              {ready ? (
                <LazyBoundary fallback={<div className={styles.formPlaceholder} aria-hidden="true" />}>
                  <ContactFormWithFocus focusRequestedRef={focusRequestedRef} reducedMotion={reducedMotion} />
                </LazyBoundary>
              ) : (
                <div className={styles.formPlaceholder}>
                  <Button variant="secondary" size="md" onClick={focusContactForm} className={pageStyles.gradientOutlineBtn}>
                    {copy.cta}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
