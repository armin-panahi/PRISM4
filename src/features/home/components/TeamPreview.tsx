import { m } from 'motion/react'
import { useCallback, useRef, useState } from 'react'
import { members } from '../../../shared/data/members'
import { MemberCard } from '../../../shared/components/MemberCard'
import { PRISM_SNAPPY_SPRING } from '../../../shared/prism-design/animations/presets'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SectionBackdrop } from '../../../shared/prism-design/components/ui/SectionBackdrop'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { formatNumber } from '../../../shared/prism-design/i18n/index'
import { cn } from '../../../shared/prism-design/utils/cn'
import { homeCopy } from '../data/homeCopy'
import { slidesBase } from '../data/slides'
import styles from '../pages/Home.module.css'

const GALLERY_OFFSETS = ['lg:mt-0', 'lg:mt-3.5', 'lg:-mt-1', 'lg:mt-4'] as const

export function TeamPreview() {
  const { t, locale } = useI18n()
  const copy = homeCopy[locale]
  const team = members
  const [activeSlide, setActiveSlide] = useState(0)
  const trackRef = useRef<HTMLUListElement>(null)
  const itemRefs = useRef<(HTMLLIElement | null)[]>([])

  const jumpToMember = useCallback((index: number) => {
    setActiveSlide(index)
    const node = itemRefs.current[index]
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    node?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest', inline: 'start' })
  }, [])

  const handleTrackScroll = useCallback(() => {
    const track = trackRef.current
    if (!track || itemRefs.current.length === 0) return
    const trackCenter = track.getBoundingClientRect().left + track.clientWidth * 0.45
    let closestIndex = 0
    let minDistance = Infinity
    itemRefs.current.forEach((node, idx) => {
      if (!node) return
      const rect = node.getBoundingClientRect()
      const distance = Math.abs(rect.left + rect.width * 0.45 - trackCenter)
      if (distance < minDistance) {
        minDistance = distance
        closestIndex = idx
      }
    })
    setActiveSlide(closestIndex)
  }, [])

  return (
    <Section id="team" labelledBy="team-title" className="cv-auto isolate overflow-x-clip">
      <SectionBackdrop variant="team" />
      <div aria-hidden="true" className={styles.teamAtmosphere} />

      <Reveal kind="clipReveal" className="min-w-0">
        <div className="border-line mb-6 grid min-w-0 gap-4 border-b pb-4 sm:mb-8 sm:pb-5 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <p className="text-accent-text mb-2 inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase sm:mb-2.5 sm:text-sm">
              <span aria-hidden="true" className="border-accent/60 bg-accent/25 size-1.5 shrink-0 rotate-45 border" />
              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,var(--accent),var(--prism-secondary))] rtl:bg-[linear-gradient(270deg,var(--accent),var(--prism-secondary))]"
              />
              <span className={styles.gradientTextAccent}>{t.nav.team}</span>
            </p>
            <h2 id="team-title" className={cn(styles.sectionHeading, 'text-fg caps-en font-semibold break-words')}>
              {t.team.title}
            </h2>
          </div>

          <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:justify-between lg:col-span-5 lg:flex-col lg:items-end lg:text-end">
            <p className="text-lead text-fg-muted max-w-md break-words lg:ms-auto">{t.team.description}</p>
            <div className="shrink-0">
              <Button to="/team" variant="secondary" size="sm" withArrow className={styles.gradientOutlineBtn}>
                {t.team.viewAll}
              </Button>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Mobile quick-jump member selector rail */}
      {team.length > 1 ? (
        <div role="group" aria-label={t.team.title} className="mb-3.5 grid grid-cols-4 gap-1 sm:hidden">
          {team.map((member, i) => {
            const active = activeSlide === i
            const firstName = member.name.split(' ')[0] ?? member.name
            return (
              <button
                key={member.id}
                type="button"
                aria-pressed={active}
                onClick={() => jumpToMember(i)}
                className={cn(
                  'relative flex min-h-11 flex-col items-start justify-center overflow-hidden rounded-sm border px-1.5 py-1.5 text-start transition-colors',
                  active
                    ? 'border-accent/70 text-fg shadow-card bg-[linear-gradient(135deg,rgb(233_99_32/0.12),rgb(245_154_72/0.07),var(--surface))] dark:bg-[linear-gradient(135deg,rgb(255_118_40/0.16),rgb(255_170_84/0.09),var(--surface))]'
                    : 'border-line/70 bg-surface/55 text-fg-muted hover:text-fg',
                )}
              >
                <span className={cn(styles.indexNumeral, 'text-[11px]')}>{formatNumber(i + 1, locale, 2)}</span>
                <span className="mt-0.5 w-full truncate text-[11px] font-semibold">{firstName}</span>
                {active ? (
                  <m.span
                    layoutId="team-mobile-tab-bar"
                    aria-hidden="true"
                    transition={PRISM_SNAPPY_SPRING}
                    className="absolute inset-x-1 bottom-0 h-0.5 bg-[linear-gradient(90deg,var(--accent),var(--prism-secondary)_55%,var(--prism-gold))]"
                  />
                ) : null}
              </button>
            )
          })}
        </div>
      ) : null}

      {/* Connected Optical Horizon & Staggered 4-Perspective Exhibition */}
      <div className={cn(styles.teamStageGlow, 'relative lg:pb-3')}>
        {/* Connecting Optical Baseline Thread behind Desktop Exhibition */}
        <span aria-hidden="true" className={cn(styles.spectralHairline, 'pointer-events-none absolute inset-x-4 top-24 -z-10 hidden opacity-40 lg:block')} />

        <ul
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="no-scrollbar max-sm:-mx-[var(--spacing-gutter)] max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:gap-3.5 max-sm:overflow-x-auto max-sm:px-[var(--spacing-gutter)] max-sm:pt-1 max-sm:pb-2.5 sm:grid sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:items-start lg:gap-5"
        >
          {team.map((member, i) => {
            const accent = slidesBase[i]?.accent ?? 'var(--accent)'
            const pkgLabel = copy.team.packageLabels[i] ?? ''

            return (
              <li
                key={member.id}
                ref={(el) => {
                  itemRefs.current[i] = el
                }}
                className={cn('min-w-0 max-sm:w-[min(80vw,18.25rem)] max-sm:shrink-0 max-sm:snap-start', GALLERY_OFFSETS[i] ?? '')}
              >
                <Reveal delay={i * 75} kind="prismRise" className="flex h-full min-w-0 flex-col">
                  {/* Editorial Specimen Header Bar */}
                  <div className="border-line/85 mb-2 flex items-center justify-between gap-2 border-b pb-1.5">
                    <div className="flex items-center gap-2">
                      <span aria-hidden="true" className="size-2 shrink-0 rotate-45" style={{ backgroundColor: accent }} />
                      <span className={styles.indexNumeral}>{formatNumber(i + 1, locale, 2)}</span>
                    </div>
                    {pkgLabel ? <span className="text-fg-subtle text-[11px] font-semibold tracking-wider uppercase">{pkgLabel}</span> : null}
                  </div>

                  {/* Canonical MemberCard preserved verbatim inside .canonical-member-card */}
                  <div className="canonical-member-card h-full flex-1" lang="fa" dir="rtl">
                    <MemberCard member={member} />
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>

      <p className="text-fg-subtle mt-2 text-center text-xs font-medium sm:hidden">{t.carousel.hint}</p>
    </Section>
  )
}
