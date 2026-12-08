import { useCallback, useEffect, useState, type RefObject } from 'react'

export function useNearViewport(ref: RefObject<HTMLElement | null>) {
  const [ready, setReady] = useState(() => typeof IntersectionObserver !== 'function')
  const loadNow = useCallback(() => setReady(true), [])

  useEffect(() => {
    const target = ref.current
    if (ready || !target) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          loadNow()
        }
      },
      { rootMargin: '600px 0px' },
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [ready, ref, loadNow])

  return { ready, loadNow }
}
