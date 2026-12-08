// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { useRef } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useNearViewport } from './useNearViewport'

function Probe() {
  const ref = useRef<HTMLDivElement>(null)
  const { ready, loadNow } = useNearViewport(ref)
  return (
    <div ref={ref}>
      <button onClick={loadNow}>Load now</button>
      {ready ? <span>Loaded</span> : <span>Waiting</span>}
    </div>
  )
}

function mockObserver() {
  let notify: IntersectionObserverCallback | undefined
  const observe = vi.fn()
  const disconnect = vi.fn()
  class Observer {
    constructor(callback: IntersectionObserverCallback) {
      notify = callback
    }
    observe = observe
    disconnect = disconnect
  }
  vi.stubGlobal('IntersectionObserver', Observer)
  return {
    observe,
    disconnect,
    enter: (isIntersecting: boolean) => notify?.([{ isIntersecting } as IntersectionObserverEntry], {} as IntersectionObserver),
  }
}

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('useNearViewport', () => {
  it('loads once when approaching the viewport and disconnects', () => {
    const observer = mockObserver()
    render(<Probe />)
    expect(screen.getByText('Waiting')).toBeTruthy()
    expect(observer.observe).toHaveBeenCalledOnce()
    act(() => observer.enter(false))
    expect(screen.getByText('Waiting')).toBeTruthy()
    act(() => observer.enter(true))
    expect(screen.getByText('Loaded')).toBeTruthy()
    expect(observer.disconnect).toHaveBeenCalled()
  })

  it('loads immediately on explicit interaction', () => {
    const observer = mockObserver()
    render(<Probe />)
    fireEvent.click(screen.getByRole('button', { name: 'Load now' }))
    expect(screen.getByText('Loaded')).toBeTruthy()
    expect(observer.disconnect).toHaveBeenCalled()
  })

  it('falls back to immediate loading when IntersectionObserver is unavailable', () => {
    vi.stubGlobal('IntersectionObserver', undefined)
    render(<Probe />)
    expect(screen.getByText('Loaded')).toBeTruthy()
  })

  it('disconnects when unmounted before entering the viewport', () => {
    const observer = mockObserver()
    const { unmount } = render(<Probe />)
    unmount()
    expect(observer.disconnect).toHaveBeenCalled()
  })
})
