import { AnimatedCounter } from '@/shared/components/ui/AnimatedCounter';
import { siteConfig } from '@/shared/data/site';
import { useI18n } from '@/shared/hooks/useI18n';
import type { PerformanceTier } from '@/shared/hooks/usePerformanceProfile';
import { cn } from '@/shared/utils/cn';

export function HeroStats({
  className,
  tier = 'high',
}: {
  className?: string;
  tier?: PerformanceTier;
}) {
  const { t, locale } = useI18n();
  const isLite = tier === 'lite';
  const useLightweightSurface = tier !== 'high';

  return (
    <div className={cn('relative w-full max-w-xl min-w-0', className)}>
      <div className="prism-frame rounded-2xl p-px">
        <dl
          className={cn(
            'divide-line relative grid grid-cols-3 divide-x overflow-hidden rounded-[calc(1rem-1px)] rtl:divide-x-reverse',
            useLightweightSurface
              ? 'bg-surface/94 border-line/50 shadow-card border'
              : 'glass-panel',
          )}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(255_105_0/0.8),rgb(255_176_0/0.7),rgb(107_124_255/0.5),transparent)] sm:inset-x-8"
          />

          {siteConfig.stats.map((stat) => (
            <div
              key={stat.id}
              className="hover:bg-fg/[0.025] flex min-h-[4.85rem] min-w-0 flex-col-reverse items-center justify-center gap-1 px-1.5 py-3 text-center transition-colors min-[390px]:px-2.5 sm:min-h-[6rem] sm:gap-1.5 sm:px-5 sm:py-4.5"
            >
              <dt className="text-fg-muted w-full text-center text-[0.6875rem] leading-snug font-medium break-words min-[390px]:text-xs sm:text-[0.8125rem]">
                {t.hero.stats[stat.id]}
              </dt>
              <dd className="stat-value text-fg w-full text-xl font-semibold tracking-tight min-[360px]:text-2xl min-[414px]:text-3xl sm:text-4xl">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  locale={locale}
                  suffixClassName="text-accent-text"
                  lightweight={isLite}
                />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
