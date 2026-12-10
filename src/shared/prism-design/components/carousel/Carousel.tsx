import { m } from 'motion/react'
import { useId, type ReactNode } from 'react'
import { PRISM_SNAPPY_SPRING } from '../../animations/presets'
import { ChevronLeftIcon, ChevronRightIcon } from '../icons/index'
import { IconButton } from '../ui/IconButton'
import { fmt, formatNumber } from '../../i18n/index'
import { useI18n } from '../../hooks/useI18n'
import { cn } from '../../utils/cn'
import { useCarousel } from './useCarousel'

interface CarouselProps<T> {
  items: T[]
  getKey: (item: T) => string
  renderItem: (item: T, index: number) => ReactNode
  label: string
  columns?: 2 | 3
  compact?: boolean
  showCounter?: boolean
  className?: string | undefined
  renderHeader?: (controls: ReactNode) => ReactNode
}

const SLIDE_WIDTHS: Record<2 | 3, string> = {
  2: 'w-[88%] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-1.5rem)/2)]',
  3: 'w-[88%] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3rem)/3)]',
}

export function Carousel<T>({ items, getKey, renderItem, label, columns = 3, compact = false, showCounter = true, className, renderHeader }: CarouselProps<T>) {
  const uid = useId()
  const { t, dir, locale } = useI18n()
  const rtl = dir === 'rtl'
  const count = items.length
  const { trackRef, setItemRef, activeIndex, isDragging, prev, next, scrollToIndex, trackProps, onKeyDown } = useCarousel({ count, rtl })

  if (count === 0) return null

  const controls =
    count > 1 ? (
      <div
        className={cn(
          'carousel-controls min-w-0 items-center justify-between gap-3',
          renderHeader ? 'flex gap-2' : cn('border-line border-t', compact ? 'mt-1 grid grid-cols-[minmax(0,1fr)_auto] gap-2 pt-1' : 'mt-6 flex flex-wrap pt-5'),
        )}
      >
        <div className={cn('flex min-w-0 items-center', compact ? 'gap-2' : 'gap-3 sm:gap-4')}>
          {showCounter ? (
            <span className="text-fg-subtle shrink-0 text-xs font-medium tabular-nums">
              {fmt(t.carousel.status, {
                current: formatNumber(activeIndex + 1, locale, 2),
                total: formatNumber(count, locale, 2),
              })}
            </span>
          ) : null}

          <div className={cn('flex min-w-0 items-center', compact ? 'no-scrollbar overflow-x-auto' : 'flex-wrap')}>
            {items.map((item, i) => {
              const active = i === activeIndex
              return (
                <button
                  key={getKey(item)}
                  type="button"
                  onClick={() => scrollToIndex(i)}
                  aria-label={fmt(t.carousel.goTo, { n: formatNumber(i + 1, locale) })}
                  aria-controls={uid}
                  aria-current={active ? 'true' : undefined}
                  className="group/dot flex h-11 min-w-6 shrink-0 items-center justify-center px-0.5 sm:min-w-7 sm:px-1"
                >
                  <span className={cn('bg-fg/20 relative block h-1.5 rounded-full transition-[width,background-color] duration-300', active ? 'w-7 sm:w-8' : 'group-hover/dot:bg-fg/40 w-2')}>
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
              )
            })}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <IconButton label={t.carousel.previous} variant="outline" size={compact ? 'sm' : 'md'} aria-controls={uid} onClick={prev}>
            <ChevronLeftIcon size={18} className="rtl:-scale-x-100" />
          </IconButton>
          <IconButton label={t.carousel.next} variant="outline" size={compact ? 'sm' : 'md'} aria-controls={uid} onClick={next}>
            <ChevronRightIcon size={18} className="rtl:-scale-x-100" />
          </IconButton>
        </div>
      </div>
    ) : null

  return (
    <section aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown} className={cn('relative w-full max-w-full min-w-0', className)}>
      {renderHeader?.(controls)}
      <div
        id={uid}
        ref={trackRef}
        {...trackProps}
        className={cn(
          'carousel-track no-scrollbar -mt-2 flex w-full max-w-full min-w-0 gap-4 overflow-x-auto pt-2 pb-3 sm:gap-5 lg:gap-6',
          isDragging ? 'cursor-grabbing select-none' : 'cursor-grab snap-x snap-mandatory',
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
            className={cn('min-w-0 shrink-0 snap-start', SLIDE_WIDTHS[columns], compact && 'max-sm:w-full')}
          >
            {renderItem(item, index)}
          </div>
        ))}
      </div>

      {!renderHeader ? controls : null}
    </section>
  )
}
