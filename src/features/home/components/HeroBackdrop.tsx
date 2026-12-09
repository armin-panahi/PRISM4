import { memo, useId } from 'react'
import { Parallax } from '../../../shared/prism-design/components/ui/Parallax'
import type { PerformanceTier } from '../../../shared/prism-design/hooks/usePerformanceProfile'
import { cn } from '../../../shared/prism-design/utils/cn'
import styles from '../pages/Home.module.css'

/**
 * Architectural prism geometry echoing PRISM4's optical identity:
 * crisp angular prism facets and delicate chromatic refraction lines
 * tuned to support text contrast without blurry distraction.
 */
function PrismFacetGeometry({ detailed }: { detailed: boolean }) {
  const uid = useId().replace(/:/g, '')

  return (
    <svg viewBox="0 0 1200 760" preserveAspectRatio="xMidYMin slice" fill="none" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full select-none rtl:-scale-x-100">
      <defs>
        <linearGradient id={`${uid}-left-facet`} x1="0.2" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.11" />
          <stop offset="0.7" stopColor="#ff7628" stopOpacity="0.045" />
          <stop offset="1" stopColor="#ff7628" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-right-facet`} x1="0.15" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#ff8533" stopOpacity="0.1" />
          <stop offset="0.65" stopColor="var(--accent)" stopOpacity="0.04" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-edge`} x1="0.15" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0.38" />
          <stop offset="0.55" stopColor="#ff8533" stopOpacity="0.24" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-blue-edge`} x1="0.2" y1="0" x2="0.95" y2="1">
          <stop offset="0" stopColor="#3b82f6" stopOpacity="0.16" />
          <stop offset="0.7" stopColor="#3b82f6" stopOpacity="0.06" />
          <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path d="M860 36 1216 680H860Z" fill={`url(#${uid}-right-facet)`} />
      <path d="M860 36 504 680H860Z" fill={`url(#${uid}-left-facet)`} />
      <path d="M860 36 1216 680H504Z" stroke={`url(#${uid}-edge)`} strokeWidth="1" />
      <line x1="860" y1="36" x2="860" y2="680" stroke={`url(#${uid}-edge)`} strokeWidth="0.9" />

      {detailed ? (
        <>
          <path d="M860 310 980 524H740Z" stroke={`url(#${uid}-edge)`} strokeWidth="0.9" opacity="0.72" />
          <line x1="860" y1="36" x2="220" y2="740" stroke={`url(#${uid}-edge)`} strokeWidth="0.75" opacity="0.55" />
          <line x1="860" y1="310" x2="54" y2="590" stroke={`url(#${uid}-blue-edge)`} strokeWidth="0.75" opacity="0.6" />
        </>
      ) : null}
    </svg>
  )
}

export const HeroBackdrop = memo(function HeroBackdrop({ tier = 'high' }: { tier?: PerformanceTier }) {
  if (tier === 'lite') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-[var(--header-height)] bottom-0 -z-10 overflow-hidden [contain:strict]">
        <div className={cn(styles.heroAtmosphere, 'absolute inset-0')} />
        <div className="to-canvas absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent" />
      </div>
    )
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-[var(--header-height)] bottom-0 -z-10 overflow-hidden [contain:strict]">
      <div className={cn(styles.heroAtmosphere, 'absolute inset-0')} />

      {tier === 'high' ? (
        <Parallax distance={28} scope="section" className="absolute inset-0">
          <div className="bg-grid absolute inset-0 opacity-65" />
          <PrismFacetGeometry detailed />
        </Parallax>
      ) : (
        <PrismFacetGeometry detailed={false} />
      )}

      <div className="to-canvas-alt/70 absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent" />
    </div>
  )
})
