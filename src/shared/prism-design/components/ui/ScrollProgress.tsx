import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

export function ScrollProgress() {
  const railRef = useRef<HTMLDivElement>(null)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    let frame = 0
    let queued = false

    const update = () => {
      queued = false
      frame = 0
      const rail = railRef.current
      if (!rail) return

      const doc = document.documentElement
      const max = Math.max(0, doc.scrollHeight - window.innerHeight)
      const raw = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      const progress = raw <= 0.002 ? 0 : raw >= 0.997 ? 1 : raw
      const value = progress.toFixed(4)

      rail.style.setProperty('--scroll-progress', value)
      rail.dataset.active = progress > 0 ? 'true' : 'false'
      rail.dataset.complete = progress >= 1 ? 'true' : 'false'
    }

    const schedule = () => {
      if (queued) return
      queued = true
      frame = requestAnimationFrame(update)
      if (!queued) frame = 0
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })

    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null
    resizeObserver?.observe(document.documentElement)

    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      resizeObserver?.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [pathname, hash])

  return (
    <div ref={railRef} aria-hidden="true" data-scroll-progress data-active="false" data-complete="false" className="prism-progress-rail">
      <div className="prism-progress-fill" />
    </div>
  )
}
