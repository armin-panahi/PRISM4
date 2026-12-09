import { m, useReducedMotion } from 'motion/react'
import { Fragment, useId, type CSSProperties } from 'react'
import { PRISM_EASE, PRISM_SNAPPY_SPRING } from '../../../shared/prism-design/animations/presets'
import { GlassPrism } from '../../../shared/prism-design/components/brand/GlassPrism'
import { ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from '../../../shared/prism-design/components/icons/index'
import { MemberPhoto } from '../../../shared/prism-design/components/media/MemberPhoto'
import { IconButton } from '../../../shared/prism-design/components/ui/IconButton'
import { SmartLink } from '../../../shared/prism-design/components/ui/SmartLink'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import type { PerformanceTier } from '../../../shared/prism-design/hooks/usePerformanceProfile'
import { useSwipe } from '../../../shared/prism-design/hooks/useSwipe'
import { fmt, formatNumber } from '../../../shared/prism-design/i18n/index'
import { cn } from '../../../shared/prism-design/utils/cn'
import type { HeroItem } from '../data/heroItems'
import { homeCopy } from '../data/homeCopy'
import { useHeroSlider } from '../hooks/useHeroSlider'
import sliderStyles from './HeroVisual.module.css'

const SLIDE_ACCENTS = ['#FF6A14', '#FF7628', '#E95B14', '#FF8533'] as const

function StageFacetLines() {
  const uid = useId().replace(/:/g, '')
  const gradId = `${uid}-stage-facet`

  return (
    <svg viewBox="0 0 600 380" preserveAspectRatio="none" aria-hidden="true" focusable="false" fill="none" className="pointer-events-none absolute inset-0 size-full opacity-55">
      <defs>
        <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1="300" y1="12" x2="580" y2="380">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.62" />
          <stop offset="0.55" stopColor="#ff8533" stopOpacity="0.28" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points="300,14 522,350 78,350" stroke={`url(#${gradId})`} strokeWidth="0.9" opacity="0.5" />
      <line x1="300" y1="14" x2="32" y2="380" stroke={`url(#${gradId})`} strokeWidth="0.85" />
      <line x1="300" y1="14" x2="568" y2="380" stroke={`url(#${gradId})`} strokeWidth="0.85" />
    </svg>
  )
}

export function HeroVisual({ items, tier = 'high' }: { items: HeroItem[]; tier?: PerformanceTier }) {
  const { t, dir, locale } = useI18n()
  const copy = homeCopy[locale]
  const rtl = dir === 'rtl'
  const reducedMotion = useReducedMotion()
  const num = (n: number) => formatNumber(n, locale)
  const slider = useHeroSlider({ count: items.length, interval: 7500, rtl })
  const swipe = useSwipe({
    onSwipeLeft: rtl ? slider.prev : slider.next,
    onSwipeRight: rtl ? slider.next : slider.prev,
  })
  const { index, count, interval, isPlaying, running, canAutoplay, handlers } = slider
  const current = items[index]
  if (!current) return null
  const { member, slide } = current
  const s = t.hero.slider

  const isHigh = tier === 'high'
  const isLite = tier === 'lite'

  const activeAccent = SLIDE_ACCENTS[index % SLIDE_ACCENTS.length]

  return (
    <section
      aria-roledescription="carousel"
      aria-label={s.label}
      style={
        {
          '--slide-accent': activeAccent,
        } as CSSProperties
      }
      className={sliderStyles.sliderRoot}
      onPointerEnter={handlers.onPointerEnter}
      onPointerLeave={handlers.onPointerLeave}
      onFocus={handlers.onFocus}
      onBlur={handlers.onBlur}
      onKeyDown={handlers.onKeyDown}
    >
      {/* 1. Studio Portrait Spotlight Stage */}
      <div className={sliderStyles.stage} {...swipe}>
        <div aria-hidden="true" className={sliderStyles.stageGrid} />

        <div className={sliderStyles.prismBackdrop}>
          <GlassPrism draw={isHigh} tone="orange" className="size-full" />
        </div>

        {!isLite ? <StageFacetLines /> : null}

        <div aria-hidden="true" className={sliderStyles.stageHeader}>
          <span className={sliderStyles.stageKicker}>{t.hero.visualLabels.studio}</span>
        </div>

        <span aria-hidden="true" className={sliderStyles.watermarkIndex}>
          {formatNumber(index + 1, locale, 2)}
        </span>

        {/* Equal-polish spotlight portraits for all 4 slides */}
        <div className={sliderStyles.portraitDeck}>
          {items.map((item, i) => {
            const active = i === index
            return (
              <div key={item.slide.id} data-active={active} aria-hidden={!active} className={sliderStyles.portraitSlide}>
                <div className={sliderStyles.portraitFrame}>
                  <span aria-hidden="true" className={sliderStyles.portraitGlow} />
                  <MemberPhoto
                    member={item.member}
                    accent={SLIDE_ACCENTS[i % SLIDE_ACCENTS.length]}
                    blend
                    loading="eager"
                    fetchPriority={i === 0 ? 'high' : 'low'}
                    sizes="(min-width: 1024px) 28vw, (min-width: 768px) 38vw, 72vw"
                    className={sliderStyles.portraitImg}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* 2. Integrated 4-Member Interactive Roster */}
      <div role="group" aria-label={copy.hero.rosterLabel} className={sliderStyles.rosterRail}>
        {items.map((item, i) => {
          const active = i === index
          return (
            <button key={item.member.id} type="button" onClick={() => slider.goTo(i)} aria-pressed={active} className={sliderStyles.rosterTab}>
              <span className={sliderStyles.rosterNum}>{formatNumber(i + 1, locale, 2)}</span>
              <span className={sliderStyles.rosterName}>{item.member.name}</span>
              {active ? (
                reducedMotion || isLite ? (
                  <span aria-hidden="true" className={sliderStyles.rosterActiveBar} />
                ) : (
                  <m.span layoutId="hero-roster-active" aria-hidden="true" transition={PRISM_SNAPPY_SPRING} className={sliderStyles.rosterActiveBar} />
                )
              ) : null}
            </button>
          )
        })}
      </div>

      {/* 3. Active Slide Readout & Restrained Navigation Controls */}
      <m.div
        key={slide.id}
        initial={reducedMotion || isLite ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.26, ease: PRISM_EASE }}
        className={sliderStyles.readout}
      >
        <div className={sliderStyles.memberInfoGlass}>
          <div className={sliderStyles.readoutHeader}>
            <div className="min-w-0">
              <p className={sliderStyles.memberName}>{member.name}</p>
              <p className={sliderStyles.memberRole}>{member.role}</p>
            </div>
            <SmartLink href={`/team/${encodeURIComponent(member.slug)}`} className={sliderStyles.profileLink}>
              <span>{copy.hero.viewProfile}</span>
              <ArrowUpRightIcon size={14} className="rtl:-scale-x-100" />
            </SmartLink>
          </div>

          <p dir="auto" className={sliderStyles.caption}>
            {slide.caption}
          </p>
        </div>

        <div className={sliderStyles.controlsRow}>
          <ul className={sliderStyles.focusList} aria-label={t.a11y.focusAreas}>
            {slide.focus.map((tag, tagIdx) => (
              <Fragment key={tag}>
                {tagIdx > 0 ? <li aria-hidden="true">·</li> : null}
                <li>{tag}</li>
              </Fragment>
            ))}
          </ul>

          <div className={sliderStyles.navCluster}>
            <IconButton label={s.previous} variant="outline" onClick={slider.prev} className="bg-surface/75 size-10 min-h-10 min-w-10 sm:size-8 sm:min-h-8 sm:min-w-8">
              <ChevronLeftIcon size={15} className="rtl:-scale-x-100" />
            </IconButton>

            <fieldset className={sliderStyles.dotFieldset}>
              <legend className="sr-only">{s.choose}</legend>
              {items.map((item, i) => {
                const isActive = i === index
                return (
                  <button
                    key={item.slide.id}
                    type="button"
                    onClick={() => slider.goTo(i)}
                    aria-label={fmt(s.slideLabel, {
                      current: num(i + 1),
                      total: num(count),
                      name: item.member.name,
                    })}
                    aria-current={isActive ? 'true' : undefined}
                    className={sliderStyles.dotButton}
                  >
                    <span className={sliderStyles.dotTrack}>
                      {isActive ? (
                        canAutoplay && isPlaying ? (
                          <span
                            key={index}
                            className={cn('slider-progress', sliderStyles.dotFill)}
                            style={{
                              animationDuration: `${interval}ms`,
                              animationPlayState: running ? 'running' : 'paused',
                            }}
                          />
                        ) : (
                          <span className={sliderStyles.dotFill} />
                        )
                      ) : null}
                    </span>
                  </button>
                )
              })}
            </fieldset>

            <IconButton label={s.next} variant="outline" onClick={slider.next} className="bg-surface/75 size-10 min-h-10 min-w-10 sm:size-8 sm:min-h-8 sm:min-w-8">
              <ChevronRightIcon size={15} className="rtl:-scale-x-100" />
            </IconButton>

            {canAutoplay ? (
              <IconButton label={isPlaying ? s.pause : s.play} variant="ghost" aria-pressed={!isPlaying} onClick={slider.toggle} className="size-10 min-h-10 min-w-10 sm:size-8 sm:min-h-8 sm:min-w-8">
                {isPlaying ? <PauseIcon size={14} fill="currentColor" /> : <PlayIcon size={14} fill="currentColor" className="ms-0.5 rtl:-scale-x-100" />}
              </IconButton>
            ) : null}
          </div>
        </div>
      </m.div>

      <p className="sr-only" aria-live={isPlaying ? 'off' : 'polite'} aria-atomic="true">
        {fmt(s.announce, {
          current: num(index + 1),
          total: num(count),
          name: member.name,
          role: member.role,
        })}
      </p>
    </section>
  )
}
