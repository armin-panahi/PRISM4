import { useEffect, useRef, type RefObject } from 'react'
import { MailIcon, SocialIcon, UsersIcon } from '../../../shared/prism-design/components/icons/index'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { IconButton } from '../../../shared/prism-design/components/ui/IconButton'
import { LazyBoundary } from '../../../shared/prism-design/components/ui/LazyBoundary'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SectionBackdrop } from '../../../shared/prism-design/components/ui/SectionBackdrop'
import { siteConfig } from '../../../shared/prism-design/data/site'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { usePrefersReducedMotion } from '../../../shared/prism-design/hooks/useMediaQuery'
import { cn } from '../../../shared/prism-design/utils/cn'
import { lazyWithRetry } from '../../../shared/prism-design/utils/lazyWithRetry'

import { useNearViewport } from '../hooks/useNearViewport'

const ContactForm = lazyWithRetry(() => import('./ContactForm'))

function focusContactInput(reducedMotion: boolean): boolean {
  const input = document.getElementById('name')
  if (!(input instanceof HTMLInputElement)) return false
  input.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' })
  input.focus({ preventScroll: true })
  return true
}

// The effect runs when the Suspense content commits, including after a retry.
function ContactFormWithFocus({ focusRequestedRef, reducedMotion }: { focusRequestedRef: RefObject<boolean>; reducedMotion: boolean }) {
  useEffect(() => {
    if (focusRequestedRef.current && focusContactInput(reducedMotion)) {
      focusRequestedRef.current = false
    }
  }, [focusRequestedRef, reducedMotion])

  return <ContactForm />
}

export function ContactSection() {
  const { t } = useI18n()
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
    <Section id="contact" labelledBy="contact-title" className="cv-auto border-line/70 isolate overflow-x-clip border-t">
      <SectionBackdrop variant="contact" />

      <div className="grid min-w-0 gap-9 sm:gap-11 md:grid-cols-[0.95fr_1.05fr] md:items-start md:gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <Reveal kind="clipReveal" className="min-w-0">
          <p className="text-accent-text inline-flex items-center gap-2.5 text-xs font-semibold sm:text-sm">
            <span aria-hidden="true" className="border-accent/60 bg-accent/25 size-1.5 shrink-0 rotate-45 border" />
            <span aria-hidden="true" className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,#ff5a00,#ffb000)] rtl:bg-[linear-gradient(270deg,#ff5a00,#ffb000)]" />
            <span>{t.contact.eyebrow}</span>
          </p>

          <h2 id="contact-title" className="text-headline text-fg mt-3.5 flex flex-col gap-1 font-semibold break-words sm:mt-5 sm:gap-2 md:max-lg:text-[2.05rem]">
            <span className="block">{t.contact.titleLine1}</span>
            <span className="text-gradient block">{t.contact.titleLine2}</span>
          </h2>

          <p className="text-lead text-fg-muted mt-4 max-w-xl sm:mt-6 md:text-[0.975rem] lg:text-[1.125rem]">{t.contact.description}</p>
          <p className="text-fg-subtle mt-2.5 text-sm font-medium sm:mt-3.5">{t.contact.supportingNote}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4 sm:mt-7">
            <Button size="lg" withArrow onClick={focusContactForm} className="w-full min-[400px]:w-auto md:max-lg:h-11 md:max-lg:px-5 md:max-lg:text-sm">
              {t.contact.cta}
            </Button>
          </div>

          <div className="border-line mt-8 border-t pt-6 sm:mt-10 sm:pt-7">
            <ul className={cn('grid min-w-0 gap-5', siteConfig.email && 'sm:grid-cols-2')}>
              {siteConfig.email ? (
                <li className="flex min-w-0 items-center gap-3.5">
                  <span className="border-line-strong/80 bg-surface/75 text-accent-text grid size-11 shrink-0 place-items-center rounded-full border shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]">
                    <MailIcon size={18} />
                  </span>
                  <div className="min-w-0">
                    <a href={`mailto:${siteConfig.email}`} dir="ltr" className="text-fg hover:text-accent-text block max-w-full truncate py-2 text-base font-medium transition-colors">
                      {siteConfig.email}
                    </a>
                  </div>
                </li>
              ) : null}

              <li className="flex min-w-0 items-start gap-3.5">
                <span className="border-line-strong/80 bg-surface/75 text-accent-text grid size-11 shrink-0 place-items-center rounded-full border shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]">
                  <UsersIcon size={18} />
                </span>
                <div className="min-w-0">
                  <p className="text-fg text-sm font-semibold sm:text-base">{t.contact.scopeTitle}</p>
                  <p className="text-fg-muted mt-1 text-xs leading-relaxed sm:text-sm">{t.contact.scopeDescription}</p>
                </div>
              </li>
            </ul>

            {siteConfig.socials.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={t.a11y.socialLinks}>
                {siteConfig.socials.map((social) => (
                  <li key={social.platform}>
                    <IconButton href={social.href} label={social.label} variant="outline">
                      <SocialIcon platform={social.platform} size={18} />
                    </IconButton>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </Reveal>

        <Reveal delay={110} kind="prismRise" className="min-w-0">
          <div ref={formPanelRef} className="prism-frame rounded-panel min-w-0 p-px">
            <div className="glass-panel relative overflow-hidden rounded-[calc(var(--radius-panel)-1px)] p-4.5 sm:p-7 md:p-6 lg:p-9">
              <span aria-hidden="true" className="prism-seam pointer-events-none absolute inset-x-10 top-0 h-px opacity-85" />
              {ready ? (
                <LazyBoundary fallback={<div aria-hidden="true" className="min-h-[26rem]" />}>
                  <ContactFormWithFocus focusRequestedRef={focusRequestedRef} reducedMotion={reducedMotion} />
                </LazyBoundary>
              ) : (
                <div aria-hidden="true" className="min-h-[26rem]" />
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
