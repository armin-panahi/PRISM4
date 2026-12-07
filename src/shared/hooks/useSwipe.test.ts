import { renderHook } from '@testing-library/react';
import type { PointerEvent } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { useSwipe } from './useSwipe';

const ev = (pointerType: string, clientX: number, clientY = 0) =>
  ({ pointerType, clientX, clientY }) as PointerEvent;

function setup() {
  const onSwipeLeft = vi.fn();
  const onSwipeRight = vi.fn();
  const { result } = renderHook(() => useSwipe({ onSwipeLeft, onSwipeRight }));
  return { onSwipeLeft, onSwipeRight, ...result.current };
}

describe('useSwipe', () => {
  it('detects left and right swipes from touch', () => {
    const s = setup();
    s.onPointerDown(ev('touch', 200));
    s.onPointerUp(ev('touch', 100));
    expect(s.onSwipeLeft).toHaveBeenCalledTimes(1);

    s.onPointerDown(ev('touch', 100));
    s.onPointerUp(ev('touch', 220));
    expect(s.onSwipeRight).toHaveBeenCalledTimes(1);
  });

  it('ignores mouse drags, short moves and mostly-vertical gestures', () => {
    const s = setup();
    s.onPointerDown(ev('mouse', 200));
    s.onPointerUp(ev('mouse', 50));
    s.onPointerDown(ev('touch', 200));
    s.onPointerUp(ev('touch', 180));
    s.onPointerDown(ev('touch', 200, 0));
    s.onPointerUp(ev('touch', 140, 120));
    expect(s.onSwipeLeft).not.toHaveBeenCalled();
    expect(s.onSwipeRight).not.toHaveBeenCalled();
  });
});
