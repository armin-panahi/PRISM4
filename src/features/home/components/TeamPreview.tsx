import { m } from 'motion/react'
import { useCallback, useRef, useState } from 'react'
import { PRISM_SNAPPY_SPRING } from '../../../shared/prism-design/animations/presets'
import { MemberCard } from '../../../shared/components/MemberCard'
import { members } from '../../../shared/data/members'
import { memberText } from '../../../shared/data/member-text'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SectionBackdrop } from '../../../shared/prism-design/components/ui/SectionBackdrop'
import { SectionHeader } from '../../../shared/prism-design/components/ui/SectionHeader'
import { formatNumber } from '../../../shared/prism-design/i18n/index'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { cn } from '../../../shared/prism-design/utils/cn'

export function TeamPreview() {
  const { t, locale, dir } = useI18n()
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
      <Reveal kind="clipReveal" className="min-w-0">
        <SectionHeader
          id="team-title"
          caps
          eyebrow={t.nav.team}
          title={t.team.title}
          description={t.team.description}
          action={
            <Button to="/team" variant="secondary" size="sm" withArrow>
              {t.team.viewAll}
            </Button>
          }
        />
      </Reveal>

      {/* Mobile quick-jump member selector rail */}
      {team.length > 1 ? (
        <div role="group" aria-label={t.team.title} className="mb-4 grid grid-cols-4 gap-1.5 sm:hidden">
          {team.map((member, i) => {
            const active = activeSlide === i
            const { name } = memberText(member, locale === 'en')
            const firstName = name.split(' ')[0] ?? name
            return (
              <button
                key={member.id}
                type="button"
                aria-pressed={active}
                onClick={() => jumpToMember(i)}
                className={cn(
                  'relative flex min-h-11 flex-col items-start justify-center overflow-hidden rounded-xl border px-1.5 py-1.5 text-start transition-colors',
                  active ? 'border-accent/65 bg-surface text-fg shadow-card' : 'border-line/70 bg-surface/55 text-fg-muted hover:text-fg',
                )}
              >
                <span className="text-accent-text text-[10px] font-semibold tabular-nums">{formatNumber(i + 1, locale, 2)}</span>
                <span className="w-full truncate text-[10px] font-semibold min-[414px]:text-[11px]">{firstName}</span>
                {active ? (
                  <m.span
                    layoutId="team-mobile-tab-bar"
                    aria-hidden="true"
                    transition={PRISM_SNAPPY_SPRING}
                    className="absolute inset-x-1.5 bottom-0 h-0.5 rounded-full bg-[linear-gradient(90deg,#ff5a00,#ffb000)]"
                  />
                ) : null}
              </button>
            )
          })}
        </div>
      ) : null}

      <ul
        ref={trackRef}
        onScroll={handleTrackScroll}
        className="no-scrollbar max-sm:-mx-[var(--spacing-gutter)] max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:gap-3.5 max-sm:overflow-x-auto max-sm:px-[var(--spacing-gutter)] max-sm:pt-1.5 max-sm:pb-3 sm:grid sm:grid-cols-2 sm:gap-6 lg:mx-auto lg:max-w-[var(--content-width)] lg:grid-cols-4"
      >
        {team.map((member, i) => (
          <li
            key={member.id}
            ref={(el) => {
              itemRefs.current[i] = el
            }}
            className="min-w-0 max-sm:w-[min(80vw,18.75rem)] max-sm:shrink-0 max-sm:snap-start"
          >
            <Reveal delay={i * 75} kind="prismRise" className="h-full min-w-0">
              <div className="canonical-member-card h-full" lang={locale} dir={dir}>
                <MemberCard member={member} />
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <p className="text-fg-subtle mt-2 text-center text-xs font-medium sm:hidden">{t.carousel.hint}</p>
    </Section>
  )
}
