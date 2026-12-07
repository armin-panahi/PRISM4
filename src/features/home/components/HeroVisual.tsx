import { Fragment, type CSSProperties } from 'react';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PauseIcon,
  PlayIcon,
} from '@/shared/components/icons';
import { GlassPrism } from '@/shared/components/brand/GlassPrism';
import { MemberPhoto } from '@/shared/components/media/MemberPhoto';
import { IconButton } from '@/shared/components/ui/IconButton';
import { fmt, formatNumber } from '@/i18n';
import { useI18n } from '@/shared/hooks/useI18n';
import type { PerformanceTier } from '@/shared/hooks/usePerformanceProfile';
import { useSwipe } from '@/shared/hooks/useSwipe';
import { cn } from '@/shared/utils/cn';
import type { HeroItem } from '../data/heroItems';
import { useHeroSlider } from '../hooks/useHeroSlider';

const BASE_SCALE = [0.94, 1, 0.97, 0.91];
const LIFT = ['1%', '-1%', '0%', '2%'];

function Trails() {
  return (
    <svg
      viewBox="0 0 600 520"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
      fill="none"
      className="pointer-events-none absolute inset-0 size-full opacity-65"
    >
      <defs>
        <linearGradient
          id="hv-trail"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="600"
          y2="0"
        >
          <stop offset="0" stopColor="#ffb000" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffb000" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ff5a00" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M-20 400C150 320 360 270 640 120"
        stroke="url(#hv-trail)"
        strokeWidth="1"
      />
      <path
        d="M-20 460C190 400 430 350 640 240"
        stroke="url(#hv-trail)"
        strokeWidth="0.8"
      />
      <path d="M40 80C220 150 420 120 640 40" stroke="url(#hv-trail)" strokeWidth="0.8" />
      <circle cx="486" cy="188" r="2.5" fill="#ffb000" />
      <circle cx="132" cy="352" r="2" fill="#ff7200" />
    </svg>
  );
}

export function HeroVisual({
  items,
  tier = 'high',
}: {
  items: HeroItem[];
  tier?: PerformanceTier;
}) {
  const { t, dir, locale } = useI18n();
  const rtl = dir === 'rtl';
  const num = (n: number) => formatNumber(n, locale);
  const slider = useHeroSlider({ count: items.length, interval: 6500, rtl });
  const swipe = useSwipe({
    onSwipeLeft: rtl ? slider.prev : slider.next,
    onSwipeRight: rtl ? slider.next : slider.prev,
  });
  const { index, count, interval, isPlaying, running, canAutoplay, handlers } = slider;
  const current = items[index];
  if (!current) return null;
  const { member, slide } = current;
  const s = t.hero.slider;

  const isHigh = tier === 'high';
  const isLite = tier === 'lite';

  return (
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <section
      aria-roledescription="carousel"
      aria-label={s.label}
      style={
        {
          '--slide-glow': `color-mix(in srgb, ${slide.accent} 58%, transparent)`,
        } as CSSProperties
      }
      className="relative w-full max-w-full min-w-0 [transition:--slide-glow_900ms_ease]"
      onPointerEnter={handlers.onPointerEnter}
      onPointerLeave={handlers.onPointerLeave}
      onFocus={handlers.onFocus}
      onBlur={handlers.onBlur}
      onKeyDown={handlers.onKeyDown}
    >
      <div
        className={cn(
          'hero-scale-in max-md:border-line/75 max-md:shadow-card relative mx-auto aspect-[1/0.94] w-full max-w-[36rem] min-w-0 touch-pan-y overflow-hidden rounded-[1.6rem] max-md:border sm:aspect-[1/0.88] md:aspect-[1/0.92] md:rounded-[2rem] lg:max-w-none',
          isLite
            ? 'max-md:bg-surface/94'
            : 'max-md:bg-surface/55 max-md:backdrop-blur-md',
        )}
        style={{ '--d': '220ms' } as CSSProperties}
        {...swipe}
      >
        <span
          aria-hidden="true"
          className="prism-seam pointer-events-none absolute inset-x-8 top-0 z-30 h-px opacity-80 md:hidden"
        />

        {/* Unboxed editorial top strip across viewports — no static pill overlays */}
        <div
          aria-hidden="true"
          className="from-canvas/75 via-canvas/20 pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between gap-3 bg-linear-to-b to-transparent px-4 pt-3.5 pb-6 md:px-5 md:pt-4"
        >
          <div className="border-accent/65 border-s-2 ps-2.5">
            <p className="text-accent-text text-[10px] font-semibold tracking-wider uppercase sm:text-[11px]">
              {t.hero.visualLabels.studio}
            </p>
            <p className="text-fg mt-0.5 text-xs font-semibold max-md:hidden">
              {t.hero.visualLabels.vision}
            </p>
          </div>
          <div className="border-line-strong/70 border-e-2 pe-2.5 text-end">
            <p className="text-fg text-[11px] font-semibold tabular-nums sm:text-xs">
              {num(index + 1)} / {num(count)}
            </p>
            <p className="text-fg-muted mt-0.5 text-[10px] font-medium max-md:hidden">
              {t.hero.visualLabels.craft}
            </p>
          </div>
        </div>

        <div
          className={cn(
            'pointer-events-none absolute -inset-[18%] rounded-full bg-[radial-gradient(closest-side,var(--slide-glow),transparent_72%)]',
            isHigh && 'px-layer [--k:9px]',
          )}
        />

        {isHigh ? (
          <svg
            viewBox="0 0 520 520"
            fill="none"
            aria-hidden="true"
            className="prism-orbit-slow pointer-events-none absolute inset-x-[6%] top-[-4%] size-[88%] opacity-40"
          >
            <circle
              cx="260"
              cy="260"
              r="246"
              stroke="url(#hv-trail)"
              strokeWidth="0.9"
              strokeDasharray="6 14 28 14"
            />
            <circle
              cx="260"
              cy="260"
              r="218"
              className="stroke-indigo-400/20"
              strokeDasharray="2 12"
            />
          </svg>
        ) : null}

        <div
          className={cn(
            'pointer-events-none absolute inset-x-[4%] top-[7%] bottom-0 md:top-[4%]',
            isHigh && 'px-layer [--k:5px]',
          )}
        >
          <GlassPrism draw={isHigh} className="size-full" />
        </div>

        {!isLite ? <Trails /> : null}

        {isHigh ? (
          <>
            <span
              aria-hidden="true"
              className="animate-float border-accent/60 absolute start-[6%] top-[16%] size-3.5 rotate-45 border will-change-transform"
            />
            <span
              aria-hidden="true"
              className="animate-float border-prism-300/40 absolute start-[3%] bottom-[28%] size-6 rounded-full border will-change-transform [animation-delay:-6s]"
            />
          </>
        ) : null}

        <ul className={cn('absolute inset-0', isHigh && 'px-layer [--k:3px]')}>
          {items.map((item, i) => {
            const active = i === index;
            const style = {
              '--x': `${(i - (count - 1) / 2) * 16}%`,
              '--s': BASE_SCALE[i] ?? 1,
              '--ty': LIFT[i] ?? '0%',
              zIndex: 20 - Math.abs(i - index),
            } as CSSProperties;
            return (
              <li key={item.slide.id}>
                <button
                  type="button"
                  tabIndex={-1}
                  data-active={active}
                  onClick={() => slider.goTo(i)}
                  aria-label={fmt(s.show, {
                    name: item.member.name,
                    role: item.member.role,
                  })}
                  aria-current={active ? 'true' : undefined}
                  style={style}
                  className={cn(
                    'cast-member cast-fade absolute bottom-0 aspect-[4/5] w-[46%] sm:w-[45%]',
                    active ? 'cursor-default' : 'cursor-pointer',
                  )}
                >
                  <MemberPhoto
                    member={item.member}
                    accent={item.slide.accent}
                    blend
                    loading="eager"
                    fetchPriority={i === 0 ? 'high' : 'low'}
                    sizes="(min-width: 1024px) 24vw, (min-width: 768px) 30vw, 46vw"
                    className="size-full object-contain object-bottom"
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <div
          aria-hidden="true"
          className="from-canvas/45 pointer-events-none absolute inset-x-0 bottom-0 z-25 h-10 bg-linear-to-t to-transparent"
        />
      </div>

      {/* Caption & semantic focus strip */}
      <div className="mx-auto mt-3.5 min-h-[9.25rem] max-w-md min-w-0 text-center min-[360px]:min-h-[8.5rem] sm:mt-4.5 sm:min-h-[7.75rem]">
        <div key={slide.id} className={isLite ? undefined : 'caption-in'}>
          <p className="text-heading text-fg font-semibold">{member.name}</p>
          <p className="text-accent-text mt-0.5 text-sm font-medium">{member.role}</p>
          <p className="text-fg-muted mt-2 text-sm leading-relaxed sm:mt-2.5">
            {slide.caption}
          </p>
          <ul
            className="text-fg-subtle mt-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-medium sm:mt-3 sm:gap-x-2.5"
            aria-label={t.a11y.focusAreas}
          >
            {slide.focus.map((tag, tagIdx) => (
              <Fragment key={tag}>
                {tagIdx > 0 ? <li aria-hidden="true">·</li> : null}
                <li>{tag}</li>
              </Fragment>
            ))}
          </ul>
        </div>
      </div>

      <p className="sr-only" aria-live={isPlaying ? 'off' : 'polite'} aria-atomic="true">
        {fmt(s.announce, {
          current: num(index + 1),
          total: num(count),
          name: member.name,
          role: member.role,
        })}
      </p>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-2 md:flex-nowrap md:gap-x-1.5 lg:gap-x-2.5">
        <IconButton label={s.previous} variant="outline" onClick={slider.prev}>
          <ChevronLeftIcon className="rtl:-scale-x-100" />
        </IconButton>

        <fieldset className="flex min-w-0 items-center max-sm:order-first max-sm:w-full max-sm:justify-center">
          <legend className="sr-only">{s.choose}</legend>
          {items.map((item, i) => {
            const isActive = i === index;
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
                className="group/dot flex h-11 min-w-9 items-center justify-center px-0.5 sm:min-w-0 sm:px-1 md:px-0.5 lg:px-1"
              >
                <span
                  className={cn(
                    'bg-fg/15 relative block h-1 overflow-hidden rounded-full transition-[width,background-color] duration-300',
                    isActive
                      ? 'w-9 sm:w-10 lg:w-12'
                      : 'group-hover/dot:bg-fg/30 w-3.5 sm:w-4 lg:w-5',
                  )}
                >
                  {isActive ? (
                    canAutoplay && isPlaying ? (
                      <span
                        key={index}
                        className="slider-progress absolute inset-0 rounded-full bg-[linear-gradient(90deg,#ff5a00,#ffb000)]"
                        style={{
                          animationDuration: `${interval}ms`,
                          animationPlayState: running ? 'running' : 'paused',
                        }}
                      />
                    ) : (
                      <span className="bg-accent absolute inset-0 rounded-full" />
                    )
                  ) : null}
                </span>
              </button>
            );
          })}
        </fieldset>

        <IconButton label={s.next} variant="outline" onClick={slider.next}>
          <ChevronRightIcon className="rtl:-scale-x-100" />
        </IconButton>

        {canAutoplay ? (
          <IconButton
            label={isPlaying ? s.pause : s.play}
            variant="ghost"
            aria-pressed={!isPlaying}
            onClick={slider.toggle}
          >
            {isPlaying ? (
              <PauseIcon size={16} fill="currentColor" />
            ) : (
              <PlayIcon
                size={16}
                fill="currentColor"
                className="ms-0.5 rtl:-scale-x-100"
              />
            )}
          </IconButton>
        ) : null}
      </div>
    </section>
  );
}
