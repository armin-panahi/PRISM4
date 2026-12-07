import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { usePrefersReducedMotion } from '@/shared/hooks/useMediaQuery';

interface HeroSliderOptions {
  count: number;
  interval?: number;
  autoplay?: boolean;
  rtl?: boolean;
}

function isKeyboardFocus(target: EventTarget): boolean {
  if (!(target instanceof Element)) return false;
  try {
    return target.matches(':focus-visible');
  } catch {
    return true;
  }
}

export function useHeroSlider({
  count,
  interval = 6500,
  autoplay = true,
  rtl = false,
}: HeroSliderOptions) {
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(!autoplay);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageHidden, setPageHidden] = useState(
    () => typeof document !== 'undefined' && document.hidden,
  );

  const canAutoplay = count > 1 && !reducedMotion;
  const isPlaying = canAutoplay && !userPaused;
  const running = isPlaying && !hovered && !focused && !pageHidden;

  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);
  const goTo = useCallback(
    (i: number) => setIndex(((i % count) + count) % count),
    [count],
  );
  const toggle = useCallback(() => setUserPaused((paused) => !paused), []);

  useEffect(() => {
    const onVisibility = () => setPageHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const remaining = useRef(interval);
  const startedAt = useRef(0);

  useEffect(() => {
    remaining.current = interval;
  }, [index, interval]);

  useEffect(() => {
    if (!running) return;
    startedAt.current = Date.now();
    const id = window.setTimeout(next, Math.max(remaining.current, 0));
    return () => {
      window.clearTimeout(id);
      remaining.current -= Date.now() - startedAt.current;
    };
  }, [running, index, next]);

  const handlers = {
    onPointerEnter: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType === 'mouse') setHovered(true);
    },
    onPointerLeave: () => setHovered(false),
    onFocus: (event: FocusEvent<HTMLElement>) => {
      if (isKeyboardFocus(event.target)) setFocused(true);
    },
    onBlur: (event: FocusEvent<HTMLElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
    },
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      switch (event.key) {
        case 'ArrowRight':
          if (rtl) prev();
          else next();
          break;
        case 'ArrowLeft':
          if (rtl) next();
          else prev();
          break;
        case 'Home':
          goTo(0);
          break;
        case 'End':
          goTo(count - 1);
          break;
        default:
          return;
      }
      event.preventDefault();
    },
  };

  return {
    index,
    count,
    interval,
    next,
    prev,
    goTo,
    toggle,
    isPlaying,
    running,
    canAutoplay,
    handlers,
  };
}

export type HeroSliderState = ReturnType<typeof useHeroSlider>;
