import { useEffect, useRef, type ReactNode } from 'react';

interface ParallaxProps {
  distance?: number;
  scope?: 'self' | 'section';
  className?: string;
  children: ReactNode;
}

export function Parallax({
  distance = 40,
  scope = 'self',
  className,
  children,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined' || !window.matchMedia) return;

    const mq = window.matchMedia(
      '(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)',
    );
    if (!mq.matches) return;

    const trigger = scope === 'section' ? (el.closest('section') ?? el) : el;
    let visible = true;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (!visible) return;
      const rect = trigger.getBoundingClientRect();
      const total = window.innerHeight + rect.height;
      if (total <= 0) return;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
      const offset = ((progress - 0.5) * 2 * distance).toFixed(2);
      el.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    const onScroll = () => {
      if (visible && !rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    let observer: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          visible = entries.some((e) => e.isIntersecting);
          if (visible) onScroll();
        },
        { rootMargin: '100px 0px' },
      );
      observer.observe(trigger);
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      el.style.removeProperty('transform');
    };
  }, [distance, scope]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
