import { useEffect, type RefObject } from 'react'

export function useMouseParallax(ref: RefObject<HTMLElement | null>, enabled = true): void {
  useEffect(() => {
    if (!enabled) return
    const root = ref.current
    if (!root) return
    const query = window.matchMedia(
      '(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    )
    const nav = navigator as Navigator & { deviceMemory?: number }
    const lowPower = (nav.hardwareConcurrency ?? 8) < 4 || (nav.deviceMemory ?? 8) < 4
    if (!query.matches || lowPower) return

    let targetX = 0
    let targetY = 0
    let x = 0
    let y = 0
    let frame = 0
    let pendingPointer: { x: number; y: number } | null = null

    const tick = () => {
      if (pendingPointer) {
        const rect = root.getBoundingClientRect()
        if (rect.width > 0 && rect.height > 0) {
          targetX = ((pendingPointer.x - rect.left) / rect.width - 0.5) * 2
          targetY = ((pendingPointer.y - rect.top) / rect.height - 0.5) * 2
        }
        pendingPointer = null
      }
      x += (targetX - x) * 0.08
      y += (targetY - y) * 0.08
      root.style.setProperty('--mx', x.toFixed(3))
      root.style.setProperty('--my', y.toFixed(3))
      frame =
        Math.abs(targetX - x) > 0.002 || Math.abs(targetY - y) > 0.002
          ? requestAnimationFrame(tick)
          : 0
    }
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    const onMove = (event: PointerEvent) => {
      pendingPointer = { x: event.clientX, y: event.clientY }
      kick()
    }
    const onLeave = () => {
      pendingPointer = null
      targetX = 0
      targetY = 0
      kick()
    }

    root.addEventListener('pointermove', onMove, { passive: true })
    root.addEventListener('pointerleave', onLeave)
    return () => {
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(frame)
      root.style.removeProperty('--mx')
      root.style.removeProperty('--my')
    }
  }, [enabled, ref])
}
