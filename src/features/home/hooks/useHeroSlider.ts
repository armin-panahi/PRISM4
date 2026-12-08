import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
} from 'react'
import { usePrefersReducedMotion } from '../../../shared/prism-design/hooks/useMediaQuery'

interface HeroSliderOptions {
  count: number
  interval?: number
  autoplay?: boolean
  rtl?: boolean
}

export function normalizeSlideIndex(index: number, count: number): number {
  return count > 0 && Number.isInteger(index) ? ((index % count) + count) % count : 0
}

function isKeyboardFocus(target: EventTarget): boolean {
  if (!(target instanceof Element)) return false
  try {
    return target.matches(':focus-visible')
  } catch {
    return true
  }
}

export function useHeroSlider({
  count: rawCount,
  interval: rawInterval = 6500,
  autoplay = true,
  rtl = false,
}: HeroSliderOptions) {
  const count = Number.isFinite(rawCount) ? Math.max(0, Math.trunc(rawCount)) : 0
  const interval = Number.isFinite(rawInterval) ? Math.max(1, rawInterval) : 6500
  const reducedMotion = usePrefersReducedMotion()
  const [rawIndex, setIndex] = useState(0)
  const index = normalizeSlideIndex(rawIndex, count)
  const [userPaused, setUserPaused] = useState(!autoplay)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [pageHidden, setPageHidden] = useState(
    () => typeof document !== 'undefined' && document.hidden,
  )

  const canAutoplay = count > 1 && !reducedMotion
  const isPlaying = canAutoplay && !userPaused
  const running = isPlaying && !hovered && !focused && !pageHidden

  const next = useCallback(
    () =>
      setIndex((previous) => normalizeSlideIndex(normalizeSlideIndex(previous, count) + 1, count)),
    [count],
  )
  const prev = useCallback(
    () =>
      setIndex((previous) => normalizeSlideIndex(normalizeSlideIndex(previous, count) - 1, count)),
    [count],
  )
  const goTo = useCallback((i: number) => setIndex(normalizeSlideIndex(i, count)), [count])
  const toggle = useCallback(() => setUserPaused((paused) => !paused), [])

  useEffect(() => {
    const onVisibility = () => setPageHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  // Cleanup records elapsed time; a new slide/count/interval starts a new countdown.
  const timer = useRef({ key: '', remaining: interval })
  useEffect(() => {
    const key = `${index}:${count}:${interval}`
    if (timer.current.key !== key) timer.current = { key, remaining: interval }
    if (!running) return
    const startedAt = Date.now()
    const id = window.setTimeout(next, Math.max(timer.current.remaining, 0))
    return () => {
      window.clearTimeout(id)
      timer.current.remaining = Math.max(0, timer.current.remaining - (Date.now() - startedAt))
    }
  }, [running, index, count, interval, next])

  const handlers = {
    onPointerEnter: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType === 'mouse') setHovered(true)
    },
    onPointerLeave: () => setHovered(false),
    onFocus: (event: FocusEvent<HTMLElement>) => {
      if (isKeyboardFocus(event.target)) setFocused(true)
    },
    onBlur: (event: FocusEvent<HTMLElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
    },
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      switch (event.key) {
        case 'ArrowRight':
          if (rtl) prev()
          else next()
          break
        case 'ArrowLeft':
          if (rtl) next()
          else prev()
          break
        case 'Home':
          goTo(0)
          break
        case 'End':
          goTo(count - 1)
          break
        default:
          return
      }
      event.preventDefault()
    },
  }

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
  }
}

export type HeroSliderState = ReturnType<typeof useHeroSlider>
