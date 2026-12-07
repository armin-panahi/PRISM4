import { startTransition, useEffect, useRef, useState, type ReactNode } from 'react';
import { enqueueDeferred, isDeferFlushed } from '@/shared/utils/deferQueue';

interface DeferredProps {
  id?: string;
  className: string;
  children: ReactNode;
}

export function Deferred({ id, className, children }: DeferredProps) {
  const [ready, setReady] = useState(false);
  const holder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ready) return;
    const mount = () =>
      isDeferFlushed() ? setReady(true) : startTransition(() => setReady(true));
    const stopQueue = enqueueDeferred(mount);
    let observer: IntersectionObserver | undefined;
    const node = holder.current;
    if (node && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => entry?.isIntersecting && mount(), {
        rootMargin: '800px 0px',
      });
      observer.observe(node);
    }
    return () => {
      stopQueue();
      observer?.disconnect();
    };
  }, [ready]);

  if (ready) return <>{children}</>;
  return <div ref={holder} id={id} aria-hidden="true" className={className} />;
}
