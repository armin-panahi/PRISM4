import { useMemo, useRef, type CSSProperties } from 'react'
import { PrismMark } from '../../../shared/prism-design/components/brand/PrismMark'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { Container } from '../../../shared/prism-design/components/ui/Container'
import { useSlides, useTeam } from '../../../shared/prism-design/hooks/useContent'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { useMouseParallax } from '../../../shared/prism-design/hooks/useMouseParallax'
import { usePerformanceProfile } from '../../../shared/prism-design/hooks/usePerformanceProfile'
import { cn } from '../../../shared/prism-design/utils/cn'
import { buildHeroItems } from '../data/heroItems'
import { homeCopy } from '../data/homeCopy'
import { slidesBase } from '../data/slides'
import styles from '../pages/Home.module.css'
import { HeroBackdrop } from './HeroBackdrop'
import sectionStyles from './HeroSection.module.css'
import { HeroVisual } from './HeroVisual'
import { TypewriterPhrase } from './TypewriterPhrase'

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export function HeroSection() {
  const { t, locale } = useI18n()
  const copy = homeCopy[locale]
  const rootRef = useRef<HTMLElement>(null)
  const { tier } = usePerformanceProfile()
  const team = useTeam()
  const slides = useSlides(slidesBase)
  const items = useMemo(() => buildHeroItems(slides, team), [slides, team])
  useMouseParallax(rootRef, tier === 'high')

  return (
    <section id="top" ref={rootRef} data-perf={tier} aria-labelledby="hero-title" className={sectionStyles.section}>
      <div className="hero-fade" style={delay(0)}>
        <HeroBackdrop tier={tier} />
      </div>

      <Container className="min-w-0">
        <div className={sectionStyles.layoutGrid}>
          {/* 1. Refined Welcome Label -> Main Team Headline -> Description -> CTAs */}
          <div className={sectionStyles.introColumn}>
            <div className={cn('hero-in', sectionStyles.welcomeRow)} style={delay(40)}>
              <span aria-hidden="true" className={sectionStyles.welcomeMark}>
                <PrismMark size={16} />
              </span>
              <span aria-hidden="true" className={sectionStyles.welcomeRule} />
              <p className={sectionStyles.welcomeLabel}>{t.hero.badge}</p>
            </div>

            <h1 id="hero-title" data-document-title={t.meta.title} tabIndex={-1} className={cn('hero-rise', sectionStyles.heading)}>
              <span className="block">{t.hero.headlineLead}</span>
              <TypewriterPhrase key={locale} phrases={t.hero.headlinePhrases} className={sectionStyles.slogan} />
            </h1>

            <p className={cn('hero-in', sectionStyles.description)} style={delay(140)}>
              {t.hero.description}
            </p>

            <div className={cn('hero-in', sectionStyles.actions)} style={delay(210)}>
              <Button to="/projects" size="md" withArrow className={cn(styles.gradientPrimaryBtn, 'w-full whitespace-nowrap min-[430px]:w-auto md:h-10 md:px-5 md:text-sm')}>
                {t.hero.ctaPrimary}
              </Button>
              <Button to="/team" variant="secondary" size="md" withArrow className={cn(styles.gradientOutlineBtn, 'w-full whitespace-nowrap min-[430px]:w-auto md:h-10 md:px-5 md:text-sm')}>
                {copy.hero.teamCta}
              </Button>
            </div>
          </div>

          {/* 2. Prismatic Studio Slider */}
          <div className="min-w-0">
            <HeroVisual items={items} tier={tier} />
          </div>
        </div>

        <div aria-hidden="true" className={sectionStyles.bottomSeam} />
      </Container>
    </section>
  )
}
