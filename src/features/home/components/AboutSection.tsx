import { useId } from 'react'
import { PrismMark } from '../../../shared/prism-design/components/brand/PrismMark'
import { ArrowRightIcon, BookOpenIcon, CodeIcon, LayersIcon, PenToolIcon, SparklesIcon, UsersIcon } from '../../../shared/prism-design/components/icons/index'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SectionBackdrop } from '../../../shared/prism-design/components/ui/SectionBackdrop'
import { SmartLink } from '../../../shared/prism-design/components/ui/SmartLink'
import { siteConfig } from '../../../shared/prism-design/data/site'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { formatNumber } from '../../../shared/prism-design/i18n/index'
import { cn } from '../../../shared/prism-design/utils/cn'
import { homeCopy } from '../data/homeCopy'
import { slidesBase } from '../data/slides'
import styles from '../pages/Home.module.css'

const PRINCIPLE_ICONS = [PenToolIcon, CodeIcon, SparklesIcon] as const
const SCOPE_ICONS = [LayersIcon, UsersIcon, CodeIcon, BookOpenIcon] as const

export function AboutSection() {
  const { t, locale } = useI18n()
  const beamGradId = `${useId().replace(/:/g, '')}-nexus-beam`
  const copy = homeCopy[locale]
  const leftScopes = copy.about.pillars.slice(0, 2)
  const rightScopes = copy.about.pillars.slice(2, 4)

  return (
    <Section id="about" labelledBy="about-title" tone="alt" className="cv-auto isolate overflow-x-clip">
      <SectionBackdrop variant="about" />
      <div aria-hidden="true" className={styles.aboutAtmosphere} />

      {/* ====================================================================
       * CHAPTER 1: TEAM PHILOSOPHY — FOUR MINDS, ONE VISION
       * Monumental Number Four Spread + Horizontal 3-Column Manifesto Ledger
       * ==================================================================== */}
      <Reveal kind="clipReveal" className="min-w-0">
        <div className="grid min-w-0 gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="min-w-0 lg:col-span-7">
            <p className="text-accent-text inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase sm:text-sm">
              <span aria-hidden="true" className="border-accent/60 bg-accent/20 size-1.5 shrink-0 rotate-45 border" />
              <span
                aria-hidden="true"
                className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,var(--accent),var(--prism-secondary)_55%,var(--prism-gold))] rtl:bg-[linear-gradient(270deg,var(--accent),var(--prism-secondary)_55%,var(--prism-gold))]"
              />
              <span className={styles.gradientTextAccent}>{t.nav.about}</span>
            </p>

            <div className="mt-2.5 flex flex-wrap items-end gap-x-4 gap-y-1.5 sm:mt-3">
              <span aria-hidden="true" className={styles.architecturalFour}>
                {formatNumber(4, locale, 2)}
              </span>
              <h2 id="about-title" className={cn(styles.sectionHeading, 'text-fg min-w-0 flex-1 pb-1 font-semibold break-words')}>
                {t.about.lines.map((line, i) => (
                  <span key={line} className={cn('inline', i > 0 && 'ms-2', i === 2 && 'text-gradient')}>
                    {line}
                  </span>
                ))}
              </h2>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <p className="text-lead text-fg-muted">{t.about.intro}</p>
            <div className="border-line/75 mt-3 flex flex-wrap items-center justify-between gap-3 border-t pt-2.5 text-xs font-medium sm:text-sm">
              <span className="text-fg-subtle">{t.hero.visualLabels.vision}</span>
              <SmartLink href="/team" className="text-accent-text hover:text-fg inline-flex items-center gap-1.5 font-semibold whitespace-nowrap transition-colors">
                <span>{t.team.viewAll}</span>
                <ArrowRightIcon size={14} className="rtl:-scale-x-100" />
              </SmartLink>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Horizontal 3-Column Swiss Manifesto Strip (01 Design | 02 Engineering | 03 Experience) */}
      <div className="border-line-strong/80 relative mt-6 border-y sm:mt-8">
        <span aria-hidden="true" className={cn(styles.spectralHairline, 'pointer-events-none absolute inset-x-0 top-0 opacity-85')} />
        <ol className="about-principles divide-line grid min-w-0 divide-y md:grid-cols-3 md:divide-x md:divide-y-0 rtl:md:divide-x-reverse">
          {t.about.principles.map((principle, i) => {
            const Icon = PRINCIPLE_ICONS[i] ?? SparklesIcon

            return (
              <li key={principle.title} className="min-w-0">
                <Reveal delay={i * 75} kind="prismRise" className="h-full min-w-0">
                  <div className={cn(styles.aboutPrincipleCol, 'about-principle group relative flex h-full flex-col justify-between px-4 py-4 sm:px-5 sm:py-5')}>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'about-principle-seam pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-[linear-gradient(90deg,var(--accent),var(--prism-secondary),var(--prism-gold),transparent)] transition-opacity duration-300 rtl:bg-[linear-gradient(270deg,var(--accent),var(--prism-secondary),var(--prism-gold),transparent)]',
                        'opacity-0 group-hover:opacity-100',
                      )}
                    />
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={cn(
                            'about-principle-number outline-num text-2xl leading-none font-semibold tabular-nums transition-transform duration-300 sm:text-[1.95rem]',
                            'group-hover:scale-105 group-hover:[-webkit-text-stroke-color:var(--accent)]',
                          )}
                        >
                          {formatNumber(i + 1, locale, 2)}
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            'about-principle-icon grid size-8 shrink-0 place-items-center rounded-sm border transition-[border-color,background-color,transform] duration-300',
                            'border-line-strong/80 bg-[linear-gradient(135deg,rgb(233_99_32/0.1),transparent)] text-accent-text group-hover:border-accent/65 group-hover:scale-105',
                          )}
                        >
                          <Icon size={15} />
                        </span>
                      </div>
                      <h3 className="about-principle-title text-heading text-fg group-hover:text-accent-text mt-2.5 font-semibold break-words transition-colors duration-200">{principle.title}</h3>
                    </div>
                    <p className="text-fg-muted mt-1.5 text-[0.84rem] leading-[1.7] sm:text-[0.89rem]">{principle.description}</p>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>

      {/* ====================================================================
       * CHAPTER 2: EXPERTISE — FOUR DIMENSIONS OF CREATION
       * Connected Geometric Refraction Matrix Around Central PRISM4 Optical Hub
       * ==================================================================== */}
      <div aria-labelledby="expertise-title" className="mt-9 pt-1 sm:mt-11 lg:mt-12">
        <Reveal kind="clipReveal" className="min-w-0">
          <div className="flex flex-col gap-2.5 md:flex-row md:items-end md:justify-between md:gap-8">
            <div className="max-w-2xl min-w-0">
              <p className="text-accent-text inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider uppercase sm:text-sm">
                <span aria-hidden="true" className="border-accent/60 bg-accent/20 size-1.5 shrink-0 rotate-45 border" />
                <span
                  aria-hidden="true"
                  className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,var(--accent),var(--prism-secondary))] rtl:bg-[linear-gradient(270deg,var(--accent),var(--prism-secondary))]"
                />
                <span className={styles.gradientTextAccent}>{copy.about.pillarsEyebrow}</span>
              </p>
              <h3 id="expertise-title" className={cn(styles.sectionHeading, 'text-fg mt-2 font-semibold break-words')}>
                {copy.about.pillarsTitle}
              </h3>
            </div>
            <p className="text-fg-muted max-w-md text-sm leading-relaxed sm:text-[0.9rem]">{copy.about.pillarsSubtitle}</p>
          </div>
        </Reveal>

        {/* Mobile/Tablet Unified Core Header (visible < lg) */}
        <div aria-hidden="true" className="mt-5 flex items-center justify-center lg:hidden">
          <span className={cn(styles.spectralHairline, 'flex-1 opacity-70')} />
          <div className="border-accent/50 bg-surface mx-3 flex shrink-0 items-center gap-2 rounded-sm border px-3.5 py-1.5 shadow-sm">
            <PrismMark size={16} />
            <span dir="ltr" className="text-fg text-xs font-bold tracking-wider">
              PRISM<span className={styles.gradientTextAccent}>4</span>
            </span>
          </div>
          <span className={cn(styles.spectralHairline, 'flex-1 opacity-70')} />
        </div>

        {/* Desktop 3-Zone Connected Optical Diagram: [A,B] -- (PRISM4 Core) -- [C,D] */}
        <div className="relative mt-4 grid min-w-0 gap-3.5 sm:grid-cols-2 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_13.5rem_minmax(0,1fr)] lg:items-center lg:gap-0">
          {/* Left Pair: A & B */}
          <ol className="relative z-10 grid gap-3.5 sm:gap-4 lg:gap-4">
            {leftScopes.map((pillar, i) => {
              const Icon = SCOPE_ICONS[i] ?? LayersIcon
              const accent = slidesBase[i]?.accent ?? 'var(--accent)'
              return (
                <li key={pillar.code} className="min-w-0">
                  <Reveal delay={i * 75} kind="prismRise" className="min-w-0">
                    <div
                      className="border-line-strong/80 bg-surface/75 dark:bg-surface/65 relative border-y border-e border-s-2 px-4 py-3.5 transition-colors hover:bg-surface sm:px-4.5 sm:py-4"
                      style={{ borderInlineStartColor: accent }}
                    >
                      <span aria-hidden="true" className="border-accent/55 pointer-events-none absolute top-0 end-0 size-2.5 border-e border-t" />
                      <div className="flex items-start gap-3">
                        <span aria-hidden="true" className="border-line-strong bg-surface-raised text-accent-text mt-0.5 grid size-8 shrink-0 place-items-center rounded-sm border">
                          <Icon size={15} />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={styles.indexNumeral}>{pillar.code}</span>
                            <span aria-hidden="true" className="text-fg-subtle text-xs">
                              //
                            </span>
                            <h4 className="text-fg min-w-0 text-sm font-semibold break-words sm:text-[0.95rem]">{pillar.label}</h4>
                          </div>
                          <p className="text-fg-muted mt-1 text-xs leading-relaxed break-words sm:text-[0.82rem]">{pillar.lead}</p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ol>

          {/* Center Suspended Architectural SVG Prism Node & Refraction Rays (Desktop lg+) */}
          <div aria-hidden="true" className="relative hidden h-full min-h-[14rem] items-center justify-center lg:flex">
            <svg viewBox="0 0 256 272" fill="none" className="pointer-events-none absolute inset-0 size-full rtl:-scale-x-100">
              <defs>
                <linearGradient id={beamGradId} x1="0" y1="0" x2="256" y2="272" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="var(--accent)" stopOpacity="0.72" />
                  <stop offset="0.5" stopColor="var(--prism-secondary)" stopOpacity="0.75" />
                  <stop offset="1" stopColor="var(--prism-gold)" stopOpacity="0.62" />
                </linearGradient>
              </defs>
              <path d="M128 136 L0 56" stroke={`url(#${beamGradId})`} strokeWidth="1.25" />
              <path d="M128 136 L0 216" stroke={`url(#${beamGradId})`} strokeWidth="1.25" />
              <path d="M128 136 L256 56" stroke={`url(#${beamGradId})`} strokeWidth="1.25" />
              <path d="M128 136 L256 216" stroke={`url(#${beamGradId})`} strokeWidth="1.25" />
              <polygon points="128,36 212,200 44,200" stroke="var(--accent)" strokeOpacity="0.26" strokeWidth="1" />
              <polygon points="128,234 196,102 60,102" stroke="var(--prism-secondary)" strokeOpacity="0.22" strokeWidth="0.9" />
              <circle cx="128" cy="136" r="52" stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="3 4" />
            </svg>

            <div className="border-accent/55 bg-surface relative z-10 flex flex-col items-center gap-1 rounded-sm border px-4 py-3 shadow-[var(--card-shadow)]">
              <PrismMark size={22} />
              <span dir="ltr" className="text-fg text-[11px] font-bold tracking-widest">
                PRISM<span className={styles.gradientTextAccent}>4</span>
              </span>
            </div>
          </div>

          {/* Right Pair: C & D */}
          <ol start={3} className="relative z-10 grid gap-3.5 sm:gap-4 lg:gap-4">
            {rightScopes.map((pillar, i) => {
              const Icon = SCOPE_ICONS[i + 2] ?? CodeIcon
              const accent = slidesBase[i + 2]?.accent ?? 'var(--accent)'
              return (
                <li key={pillar.code} className="min-w-0">
                  <Reveal delay={(i + 2) * 75} kind="prismRise" className="min-w-0">
                    <div
                      className="border-line-strong/80 bg-surface/75 dark:bg-surface/65 relative border-y border-s border-e-2 px-4 py-3.5 transition-colors hover:bg-surface sm:px-4.5 sm:py-4"
                      style={{ borderInlineEndColor: accent }}
                    >
                      <span aria-hidden="true" className="border-accent/55 pointer-events-none absolute top-0 start-0 size-2.5 border-s border-t" />
                      <div className="flex items-start gap-3">
                        <span aria-hidden="true" className="border-line-strong bg-surface-raised text-accent-text mt-0.5 grid size-8 shrink-0 place-items-center rounded-sm border">
                          <Icon size={15} />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={styles.indexNumeral}>{pillar.code}</span>
                            <span aria-hidden="true" className="text-fg-subtle text-xs">
                              //
                            </span>
                            <h4 className="text-fg min-w-0 text-sm font-semibold break-words sm:text-[0.95rem]">{pillar.label}</h4>
                          </div>
                          <p className="text-fg-muted mt-1 text-xs leading-relaxed break-words sm:text-[0.82rem]">{pillar.lead}</p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </div>

      {/* Optional Video Stage when siteConfig.storyVideoSrc is provided */}
      {siteConfig.storyVideoSrc ? (
        <div className={cn(styles.prismCardFrame, 'mt-8 w-full sm:mt-9')}>
          <div className="bg-surface-raised relative aspect-video w-full overflow-hidden rounded-xs">
            <video src={siteConfig.storyVideoSrc} aria-label={t.a11y.storyVideo} playsInline preload="metadata" className="block size-full object-cover">
              {siteConfig.storyCaptionsSrc ? <track kind="captions" src={siteConfig.storyCaptionsSrc} default /> : null}
            </video>
          </div>
        </div>
      ) : null}
    </Section>
  )
}
