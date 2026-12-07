import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockMatchMedia } from '@/test/setup';
import { useTypewriter } from './useTypewriter';

describe('useTypewriter', () => {
  beforeEach(() => {
    mockMatchMedia();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('types character by character, pauses, deletes, and advances to the next phrase', () => {
    const { result } = renderHook(() =>
      useTypewriter({
        phrases: ['Hi.', 'Go.'],
        typeSpeedMs: 50,
        deleteSpeedMs: 25,
        pauseAfterTypeMs: 200,
        pauseBeforeNextMs: 100,
      }),
    );

    expect(result.current.displayText).toBe('');
    expect(result.current.activeFullPhrase).toBe('Hi.');

    act(() => vi.advanceTimersByTime(50));
    expect(result.current.displayText).toBe('H');

    act(() => vi.advanceTimersByTime(50));
    expect(result.current.displayText).toBe('Hi');

    act(() => vi.advanceTimersByTime(150));
    expect(result.current.displayText).toBe('Hi.');

    act(() => vi.advanceTimersByTime(200));
    act(() => vi.advanceTimersByTime(25));
    expect(result.current.displayText).toBe('Hi');

    act(() => vi.advanceTimersByTime(25));
    expect(result.current.displayText).toBe('H');

    act(() => vi.advanceTimersByTime(25));
    expect(result.current.displayText).toBe('');

    act(() => vi.advanceTimersByTime(100));
    act(() => vi.advanceTimersByTime(50));
    expect(result.current.displayText).toBe('G');
    expect(result.current.activeFullPhrase).toBe('Go.');
  });

  it('merges Persian ZWNJ joiners cleanly without empty frames', () => {
    const { result } = renderHook(() =>
      useTypewriter({
        phrases: ['ذهن‌های'],
        typeSpeedMs: 50,
      }),
    );

    act(() => vi.advanceTimersByTime(50));
    expect(result.current.displayText).toBe('ذ');
    act(() => vi.advanceTimersByTime(50));
    expect(result.current.displayText).toBe('ذه');
    act(() => vi.advanceTimersByTime(50));
    expect(result.current.displayText).toBe('ذهن\u200C');
  });

  it('shows the first phrase statically when prefers-reduced-motion is enabled', () => {
    mockMatchMedia((query) => query.includes('prefers-reduced-motion'));
    const { result } = renderHook(() =>
      useTypewriter({
        phrases: ['Creative Minds.', 'Digital Innovators.'],
      }),
    );

    expect(result.current.isStatic).toBe(true);
    expect(result.current.displayText).toBe('Creative Minds.');

    act(() => vi.advanceTimersByTime(5000));
    expect(result.current.displayText).toBe('Creative Minds.');
  });

  it('types line1 then line2 across two-line slogan pairs and shows both statically in reduced motion', () => {
    const { result } = renderHook(() =>
      useTypewriter({
        phrases: [
          { line1: 'Ab', line2: 'Cd' },
          { line1: 'Ef', line2: 'Gh' },
        ],
        typeSpeedMs: 40,
        deleteSpeedMs: 20,
        pauseAfterTypeMs: 200,
        pauseBeforeNextMs: 80,
      }),
    );

    expect(result.current.line1Text).toBe('');
    expect(result.current.line2Text).toBe('');
    expect(result.current.activeLine).toBe(1);

    act(() => vi.advanceTimersByTime(40));
    expect(result.current.line1Text).toBe('A');
    expect(result.current.activeLine).toBe(1);

    act(() => vi.advanceTimersByTime(40));
    expect(result.current.line1Text).toBe('Ab');
    expect(result.current.activeLine).toBe(2);

    act(() => vi.advanceTimersByTime(120));
    expect(result.current.line2Text).toBe('C');

    act(() => vi.advanceTimersByTime(40));
    expect(result.current.line1Text).toBe('Ab');
    expect(result.current.line2Text).toBe('Cd');
    expect(result.current.activeFullPhrase).toBe('Ab Cd');

    mockMatchMedia((query) => query.includes('prefers-reduced-motion'));
    const staticHook = renderHook(() =>
      useTypewriter({
        phrases: [{ line1: 'Creative Minds.', line2: 'Building What’s Next.' }],
      }),
    );
    expect(staticHook.result.current.line1Text).toBe('Creative Minds.');
    expect(staticHook.result.current.line2Text).toBe('Building What’s Next.');
    expect(staticHook.result.current.isStatic).toBe(true);
  });
});
