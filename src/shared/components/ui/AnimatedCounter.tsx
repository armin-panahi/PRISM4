import { useEffect, useRef, useState } from 'react';
import { formatNumber, type Locale } from '@/i18n';
import { usePrefersReducedMotion } from '@/shared/hooks/useMediaQuery';
import { cn } from '@/shared/utils/cn';

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  locale: Locale;
  durationMs?: number;
  className?: string;
  suffixClassName?: string;
  lightweight?: boolean;
}

type CounterPhase = 'idle' | 'counting' | 'complete';

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  locale,
  durationMs = 1350,
  className,
  suffixClassName,
  lightweight = false,
}: AnimatedCounterProps) {
  const reducedMotion = usePrefersReducedMotion();

  const rootRef = useRef<HTMLSpanElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);
  const isCompletedRef = useRef(false);
  const localeRef = useRef(locale);

  const target = Math.max(0, Math.round(value));
  const [phase, setPhase] = useState<CounterPhase>(
    reducedMotion || target <= 0 ? 'complete' : 'idle',
  );

  useEffect(() => {
    localeRef.current = locale;
  }, [locale]);

  const effectiveDuration = lightweight ? Math.min(durationMs, 850) : durationMs;
  const formattedFinal = formatNumber(target, locale);
  const initialDisplay =
    reducedMotion || target <= 0 ? formattedFinal : formatNumber(0, locale);

  useEffect(() => {
    if (isCompletedRef.current && numberRef.current) {
      numberRef.current.textContent = formatNumber(target, locale);
    }
  }, [locale, target]);

  useEffect(() => {
    const numberEl = numberRef.current;
    const rootEl = rootRef.current;
    if (!numberEl || !rootEl) return;

    if (reducedMotion || target <= 0) {
      hasAnimatedRef.current = true;
      isCompletedRef.current = true;
      numberEl.textContent = formatNumber(target, localeRef.current);
      return;
    }

    if (isCompletedRef.current) {
      numberEl.textContent = formatNumber(target, localeRef.current);
      return;
    }

    if (hasAnimatedRef.current) return;

    let rafId = 0;

    const runAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      setPhase('counting');

      const startTime = performance.now();
      let lastRendered = -1;

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / effectiveDuration);
        const eased = easeOutQuart(progress);
        const current = Math.min(target, Math.max(0, Math.round(target * eased)));

        if (current !== lastRendered) {
          lastRendered = current;
          if (numberRef.current) {
            numberRef.current.textContent = formatNumber(current, localeRef.current);
          }
        }

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          isCompletedRef.current = true;
          if (numberRef.current) {
            numberRef.current.textContent = formatNumber(target, localeRef.current);
          }
          setPhase('complete');
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    let observer: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            runAnimation();
          }
        },
        { threshold: 0.15 },
      );
      observer.observe(rootEl);
    } else {
      runAnimation();
    }

    return () => {
      observer?.disconnect();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        if (!isCompletedRef.current) {
          hasAnimatedRef.current = false;
        }
      }
    };
  }, [effectiveDuration, reducedMotion, target]);

  const effectivePhase: CounterPhase = reducedMotion || target <= 0 ? 'complete' : phase;
  const isComplete = effectivePhase === 'complete';
  const isCounting = effectivePhase === 'counting';

  return (
    <span
      ref={rootRef}
      data-complete={isComplete ? 'true' : 'false'}
      data-phase={effectivePhase}
      className={cn('group/stat relative inline-grid place-items-center', className)}
    >
      <span className="sr-only">
        {prefix}
        {formattedFinal}
        {suffix}
      </span>

      <span
        aria-hidden="true"
        dir="ltr"
        className="stat-value pointer-events-none invisible col-start-1 row-start-1 select-none"
      >
        {prefix ? <span>{prefix}</span> : null}
        <span>{formattedFinal}</span>
        {suffix ? <span className={suffixClassName}>{suffix}</span> : null}
      </span>

      <span
        aria-hidden="true"
        dir="ltr"
        className={cn(
          'stat-value relative col-start-1 row-start-1 transition-[transform,opacity] duration-300 ease-out',
          !reducedMotion && !lightweight && isCounting && 'scale-105',
          isComplete ? 'scale-100 opacity-100' : 'opacity-90',
        )}
      >
        {prefix ? <span>{prefix}</span> : null}
        <span
          ref={numberRef}
          className={cn(
            'transition-colors duration-300',
            isCounting && 'text-accent-text',
          )}
        >
          {initialDisplay}
        </span>
        {suffix ? (
          <span
            className={cn(
              'transition-opacity duration-300',
              isComplete ? 'opacity-100' : 'opacity-65',
              suffixClassName,
            )}
          >
            {suffix}
          </span>
        ) : null}
      </span>

      {!lightweight ? (
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-x-1 -bottom-1.5 h-[2px] origin-center rounded-full bg-[linear-gradient(90deg,transparent,#ff5a00_25%,#ffb000_75%,transparent)] transition-[transform,opacity] duration-500 ease-out',
            isComplete
              ? 'scale-x-100 opacity-30'
              : isCounting
                ? 'scale-x-100 opacity-85'
                : 'scale-x-0 opacity-0',
          )}
        />
      ) : null}
    </span>
  );
}
