import { AnimatedCounter } from '../../../shared/prism-design/components/ui/AnimatedCounter'
import { siteConfig } from '../../../shared/prism-design/data/site'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import type { PerformanceTier } from '../../../shared/prism-design/hooks/usePerformanceProfile'
import { formatNumber } from '../../../shared/prism-design/i18n/index'
import { cn } from '../../../shared/prism-design/utils/cn'
import styles from '../pages/Home.module.css'

export function HeroStats({ className, tier = 'high' }: { className?: string; tier?: PerformanceTier }) {
  const { t, locale } = useI18n()
  const isLite = tier === 'lite'

  return (
    <div className={cn('relative w-full min-w-0', className)}>
      <dl className="border-line-strong/75 divide-line relative grid grid-cols-1 divide-y border-y bg-surface/55 dark:bg-surface/40 min-[420px]:grid-cols-3 min-[420px]:divide-x min-[420px]:divide-y-0 rtl:min-[420px]:divide-x-reverse">
        <span aria-hidden="true" className={cn(styles.spectralHairline, 'pointer-events-none absolute inset-x-0 top-0 opacity-85')} />

        {siteConfig.stats.map((stat, i) => (
          <div
            key={stat.id}
            className="hover:bg-fg/[0.03] flex min-w-0 items-center justify-between gap-3 px-3.5 py-2.5 transition-colors min-[420px]:flex-col-reverse min-[420px]:justify-center min-[420px]:gap-1 min-[420px]:px-3 min-[420px]:py-3 sm:flex-row-reverse sm:justify-between sm:px-5 sm:py-3.5 lg:px-6"
          >
            <div className="flex min-w-0 items-center gap-2 min-[420px]:flex-col min-[420px]:text-center sm:flex-row sm:text-start">
              <span aria-hidden="true" className={cn(styles.indexNumeral, 'max-[419px]:inline min-[420px]:hidden sm:inline')}>
                {formatNumber(i + 1, locale, 2)}
              </span>
              <dt className="text-fg-muted text-xs font-medium break-words sm:text-[0.84rem]">{t.hero.stats[stat.id]}</dt>
            </div>
            <dd className="stat-value text-fg shrink-0 text-xl font-semibold tracking-tight tabular-nums sm:text-2xl lg:text-[1.65rem]">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} locale={locale} suffixClassName={styles.gradientTextAccent} lightweight={isLite} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
