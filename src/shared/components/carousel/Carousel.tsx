import { m } from 'motion/react';
import { useId, type ReactNode } from 'react';
import { PRISM_SNAPPY_SPRING } from '@/shared/animations/presets';
import { ChevronLeftIcon, ChevronRightIcon } from '@/shared/components/icons';
import { IconButton } from '@/shared/components/ui/IconButton';
import { fmt, formatNumber } from '@/i18n';
import { useI18n } from '@/shared/hooks/useI18n';
import { cn } from '@/shared/utils/cn';
import { useCarousel } from './useCarousel';

interface CarouselProps<T> {
  items: T[];
  getKey: (item: T) => string;
  renderItem: (item: T, index: number) => ReactNode;
  label: string;
  columns?: 2 | 3;
  className?: string;
}

const SLIDE_WIDTHS: Record<2 | 3, string> = {
  2: 'w-[88%] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-1.5rem)/2)]',
  3: 'w-[88%] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3rem)/3)]',
};

export function Carousel<T>({
  items,
  getKey,
  renderItem,
  label,
  columns = 3,
  className,
}: CarouselProps<T>) {
  const uid = useId();
  const { t, dir, locale } = useI18n();
  const rtl = dir === 'rtl';
  const count = items.length;
  const {
    trackRef,
    setItemRef,
    activeIndex,
    isDragging,
    prev,
    next,
    scrollToIndex,
    trackProps,
    onKeyDown,
  } = useCarousel({ count, rtl });

  if (count === 0) return null;

  return (
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <section
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn('relative w-full max-w-full min-w-0', className)}
    >
      <div
        ref={trackRef}
        {...trackProps}
        className={cn(
          'no-scrollbar -mt-2 flex w-full max-w-full min-w-0 gap-4 overflow-x-auto pt-2 pb-3 sm:gap-5 lg:gap-6',
          isDragging
            ? 'cursor-grabbing select-none'
            : 'cursor-grab snap-x snap-mandatory',
        )}
      >
        {items.map((item, index) => (
          <div
            key={getKey(item)}
            ref={setItemRef(index)}
            aria-roledescription="slide"
            aria-label={fmt(t.carousel.status, {
              current: formatNumber(index + 1, locale),
              total: formatNumber(count, locale),
            })}
            className={cn('min-w-0 shrink-0 snap-start', SLIDE_WIDTHS[columns])}
          >
            {renderItem(item, index)}
          </div>
        ))}
      </div>

      {count > 1 ? (
        <div className="border-line mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <span className="text-fg-subtle shrink-0 text-xs font-medium tabular-nums">
              {fmt(t.carousel.status, {
                current: formatNumber(activeIndex + 1, locale, 2),
                total: formatNumber(count, locale, 2),
              })}
            </span>

            <div className="flex min-w-0 flex-wrap items-center">
              {items.map((item, i) => {
                const active = i === activeIndex;
                return (
                  <button
                    key={getKey(item)}
                    type="button"
                    onClick={() => scrollToIndex(i)}
                    aria-label={fmt(t.carousel.goTo, { n: formatNumber(i + 1, locale) })}
                    aria-current={active ? 'true' : undefined}
                    className="group/dot flex h-11 min-w-6 items-center justify-center px-0.5 sm:min-w-7 sm:px-1"
                  >
                    <span
                      className={cn(
                        'bg-fg/20 relative block h-1.5 rounded-full transition-[width,background-color] duration-300',
                        active ? 'w-7 sm:w-8' : 'group-hover/dot:bg-fg/40 w-2',
                      )}
                    >
                      {active ? (
                        <m.span
                          layoutId={`${uid}-active-dot`}
                          aria-hidden="true"
                          transition={PRISM_SNAPPY_SPRING}
                          className="absolute inset-0 rounded-full bg-[linear-gradient(90deg,#ff5a00,#ffb000)] shadow-[0_2px_10px_-2px_rgb(255_95_0/0.6)]"
                        />
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <IconButton label={t.carousel.previous} variant="outline" onClick={prev}>
              <ChevronLeftIcon size={18} className="rtl:-scale-x-100" />
            </IconButton>
            <IconButton label={t.carousel.next} variant="outline" onClick={next}>
              <ChevronRightIcon size={18} className="rtl:-scale-x-100" />
            </IconButton>
          </div>
        </div>
      ) : null}
    </section>
  );
}
