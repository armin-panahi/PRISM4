import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockMatchMedia } from '@/test/setup';
import { AnimatedCounter } from './AnimatedCounter';

type ObserverCallback = (
  entries: IntersectionObserverEntry[],
  observer: IntersectionObserver,
) => void;

describe('AnimatedCounter', () => {
  const originalIntersectionObserver = window.IntersectionObserver;
  let observerCallbacks: ObserverCallback[] = [];
  const disconnectMock = vi.fn();

  beforeEach(() => {
    mockMatchMedia();
    observerCallbacks = [];
    disconnectMock.mockClear();

    class MockIntersectionObserver {
      constructor(cb: ObserverCallback) {
        observerCallbacks.push(cb);
      }
      observe() {}
      disconnect() {
        disconnectMock();
      }
      unobserve() {}
      takeRecords() {
        return [];
      }
      root = null;
      rootMargin = '';
      thresholds = [0.15];
    }

    Object.defineProperty(window, 'IntersectionObserver', {
      writable: true,
      configurable: true,
      value: MockIntersectionObserver,
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    Object.defineProperty(window, 'IntersectionObserver', {
      writable: true,
      configurable: true,
      value: originalIntersectionObserver,
    });
  });

  it('starts strictly at 0, animates once to the target value on intersection, and preserves accessible final text', () => {
    vi.useFakeTimers();
    const { container } = render(
      <AnimatedCounter value={12} suffix="+" locale="en" durationMs={1000} />,
    );

    expect(screen.getByText('12+')).toBeInTheDocument();

    const root = container.firstElementChild as HTMLElement;
    expect(root.dataset.complete).toBe('false');

    const liveLayer = container.querySelectorAll('.stat-value')[1];
    expect(liveLayer?.textContent).toBe('0+');

    act(() => {
      observerCallbacks[0]?.(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      );
    });
    expect(disconnectMock).toHaveBeenCalledTimes(1);

    act(() => {
      vi.advanceTimersByTime(1150);
    });

    expect(liveLayer?.textContent).toBe('12+');
    expect(root.dataset.complete).toBe('true');
  });

  it('renders the final value immediately without animating when prefers-reduced-motion is enabled', () => {
    mockMatchMedia((query) => query.includes('prefers-reduced-motion'));
    const { container } = render(<AnimatedCounter value={12} suffix="+" locale="fa" />);

    const root = container.firstElementChild as HTMLElement;
    expect(root.dataset.complete).toBe('true');
    const liveLayer = container.querySelectorAll('.stat-value')[1];
    expect(liveLayer?.textContent).toBe('۱۲+');
  });
});
