import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { usePrefersReducedMotion } from '@/shared/hooks/useMediaQuery';

interface UseCarouselOptions {
  count: number;
  rtl?: boolean;
}

export function useCarousel({ count, rtl = false }: UseCarouselOptions) {
  const reducedMotion = usePrefersReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(count > 1);
  const [isDragging, setIsDragging] = useState(false);

  const dragState = useRef<{
    active: boolean;
    startX: number;
    scrollLeft: number;
    moved: boolean;
  }>({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const updateMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track || count === 0) return;

    const trackRect = track.getBoundingClientRect();
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const currentScroll = Math.abs(track.scrollLeft);

    setCanPrev(currentScroll > 6);
    setCanNext(maxScroll - currentScroll > 6);

    let closest = 0;
    let minDiff = Infinity;
    for (let i = 0; i < count; i++) {
      const el = itemRefs.current[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const diff = rtl
        ? Math.abs(rect.right - trackRect.right)
        : Math.abs(rect.left - trackRect.left);
      if (diff < minDiff) {
        minDiff = diff;
        closest = i;
      }
    }

    if (maxScroll > 8 && maxScroll - currentScroll <= 6 && closest < count - 1) {
      closest = Math.max(closest, count - 1);
    }

    setActiveIndex(closest);
  }, [count, rtl]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        updateMetrics();
      });
    };
    updateMetrics();
    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [updateMetrics]);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || count === 0) return;
      const clamped = Math.max(0, Math.min(count - 1, index));
      const el = itemRefs.current[clamped];
      if (!el) return;

      const trackRect = track.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      const delta = rtl ? elRect.right - trackRect.right : elRect.left - trackRect.left;

      track.scrollTo({
        left: track.scrollLeft + delta,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
      setActiveIndex(clamped);
    },
    [count, rtl, reducedMotion],
  );

  const prev = useCallback(() => {
    scrollToIndex(activeIndex > 0 ? activeIndex - 1 : count - 1);
  }, [activeIndex, count, scrollToIndex]);

  const next = useCallback(() => {
    scrollToIndex(activeIndex < count - 1 ? activeIndex + 1 : 0);
  }, [activeIndex, count, scrollToIndex]);

  const onPointerDown = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      active: true,
      startX: event.clientX,
      scrollLeft: track.scrollLeft,
      moved: false,
    };
  }, []);

  const onPointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const state = dragState.current;
    if (!state.active) return;
    const track = trackRef.current;
    if (!track) return;
    const dx = event.clientX - state.startX;
    if (!state.moved && Math.abs(dx) > 6) {
      state.moved = true;
      setIsDragging(true);
    }
    if (state.moved) {
      track.scrollLeft = state.scrollLeft - dx;
    }
  }, []);

  const endDrag = useCallback(() => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    if (dragState.current.moved) {
      requestAnimationFrame(() => {
        dragState.current.moved = false;
        setIsDragging(false);
      });
    }
  }, []);

  const onClickCapture = useCallback((event: React.MouseEvent) => {
    if (dragState.current.moved) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, []);

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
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
          scrollToIndex(0);
          break;
        case 'End':
          scrollToIndex(count - 1);
          break;
        default:
          return;
      }
      event.preventDefault();
    },
    [count, next, prev, rtl, scrollToIndex],
  );

  const setItemRef = useCallback(
    (index: number) => (node: HTMLDivElement | null) => {
      itemRefs.current[index] = node;
    },
    [],
  );

  return {
    trackRef,
    setItemRef,
    activeIndex,
    canPrev,
    canNext,
    isDragging,
    prev,
    next,
    scrollToIndex,
    trackProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onPointerLeave: endDrag,
      onClickCapture,
    },
    onKeyDown,
  };
}
