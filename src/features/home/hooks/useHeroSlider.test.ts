// @vitest-environment jsdom
import { act, cleanup, renderHook } from '@testing-library/react'
import type { PointerEvent } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mockMatchMedia } from './mockMatchMedia'
import { normalizeSlideIndex, useHeroSlider } from './useHeroSlider'

const mouse = { pointerType: 'mouse' } as PointerEvent<HTMLElement>

describe('normalizeSlideIndex', () => {
  it('handles empty sliders, negative indices and invalid values', () => {
    expect(normalizeSlideIndex(-1, 4)).toBe(3)
    expect(normalizeSlideIndex(5, 4)).toBe(1)
    expect(normalizeSlideIndex(1, 0)).toBe(0)
    expect(normalizeSlideIndex(Number.NaN, 4)).toBe(0)
  })
})

describe('useHeroSlider', () => {
  beforeEach(() => {
    mockMatchMedia()
    vi.useFakeTimers()
  })
  afterEach(() => {
    cleanup()
    vi.useRealTimers()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('wraps around in both directions', () => {
    const { result } = renderHook(() => useHeroSlider({ count: 4, autoplay: false }))
    act(() => result.current.prev())
    expect(result.current.index).toBe(3)
    act(() => result.current.next())
    expect(result.current.index).toBe(0)
    act(() => result.current.goTo(2))
    expect(result.current.index).toBe(2)
  })

  it('advances automatically after the interval', () => {
    const { result } = renderHook(() => useHeroSlider({ count: 4, interval: 1000 }))
    expect(result.current.running).toBe(true)
    act(() => void vi.advanceTimersByTime(1000))
    expect(result.current.index).toBe(1)
    act(() => void vi.advanceTimersByTime(1000))
    expect(result.current.index).toBe(2)
  })

  it('pauses on hover and resumes with the remaining time', () => {
    const { result } = renderHook(() => useHeroSlider({ count: 4, interval: 6500 }))
    act(() => void vi.advanceTimersByTime(3000))
    act(() => result.current.handlers.onPointerEnter(mouse))
    expect(result.current.running).toBe(false)
    act(() => void vi.advanceTimersByTime(20000))
    expect(result.current.index).toBe(0)

    act(() => result.current.handlers.onPointerLeave())
    act(() => void vi.advanceTimersByTime(3499))
    expect(result.current.index).toBe(0)
    act(() => void vi.advanceTimersByTime(1))
    expect(result.current.index).toBe(1)
  })

  it('stops when the user pauses it and restarts on toggle', () => {
    const { result } = renderHook(() => useHeroSlider({ count: 4, interval: 1000 }))
    act(() => result.current.toggle())
    expect(result.current.isPlaying).toBe(false)
    act(() => void vi.advanceTimersByTime(5000))
    expect(result.current.index).toBe(0)
    act(() => result.current.toggle())
    act(() => void vi.advanceTimersByTime(1000))
    expect(result.current.index).toBe(1)
  })

  it('gives every slide a full interval after a manual change', () => {
    const { result } = renderHook(() => useHeroSlider({ count: 4, interval: 1000 }))
    act(() => void vi.advanceTimersByTime(900))
    act(() => result.current.next())
    act(() => void vi.advanceTimersByTime(900))
    expect(result.current.index).toBe(1)
    act(() => void vi.advanceTimersByTime(100))
    expect(result.current.index).toBe(2)
  })

  it('clears its timer on unmount', () => {
    const { unmount } = renderHook(() => useHeroSlider({ count: 4, interval: 1000 }))
    expect(vi.getTimerCount()).toBe(1)
    unmount()
    expect(vi.getTimerCount()).toBe(0)
  })

  it('never autoplays when the user prefers reduced motion', () => {
    mockMatchMedia((query) => query.includes('prefers-reduced-motion'))
    const { result } = renderHook(() => useHeroSlider({ count: 4, interval: 1000 }))
    expect(result.current.canAutoplay).toBe(false)
    act(() => void vi.advanceTimersByTime(10000))
    expect(result.current.index).toBe(0)
    expect(vi.getTimerCount()).toBe(0)
  })

  it('supports zero slides and a changing slide count', () => {
    const { result, rerender } = renderHook(
      ({ count }) => useHeroSlider({ count, autoplay: false }),
      { initialProps: { count: 4 } },
    )
    act(() => result.current.goTo(3))
    rerender({ count: 2 })
    expect(result.current.index).toBe(1)
    rerender({ count: 0 })
    act(() => result.current.next())
    expect(result.current.index).toBe(0)
    expect(result.current.running).toBe(false)
  })

  it('starts a full countdown when the interval changes', () => {
    const { result, rerender } = renderHook(
      ({ interval }) => useHeroSlider({ count: 4, interval }),
      { initialProps: { interval: 1000 } },
    )
    act(() => void vi.advanceTimersByTime(900))
    rerender({ interval: 2000 })
    act(() => void vi.advanceTimersByTime(1999))
    expect(result.current.index).toBe(0)
    act(() => void vi.advanceTimersByTime(1))
    expect(result.current.index).toBe(1)
  })
})
