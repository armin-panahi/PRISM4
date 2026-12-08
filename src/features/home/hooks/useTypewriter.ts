import { useEffect, useMemo, useState } from 'react'
import type { HeroSlogan } from '../../../shared/prism-design/i18n/types'
import { usePrefersReducedMotion } from '../../../shared/prism-design/hooks/useMediaQuery'

export type TypewriterPhraseInput = string | HeroSlogan

export interface UseTypewriterOptions {
  phrases: readonly TypewriterPhraseInput[]
  typeSpeedMs?: number
  deleteSpeedMs?: number
  pauseAfterTypeMs?: number
  pauseBeforeNextMs?: number
}

function splitGraphemes(text: string): string[] {
  const IntlWithSegmenter = Intl as typeof Intl & {
    Segmenter?: new (
      locales?: string | string[],
      options?: { granularity?: 'grapheme' | 'word' | 'sentence' },
    ) => { segment: (input: string) => Iterable<{ segment: string }> }
  }

  const raw = IntlWithSegmenter.Segmenter
    ? Array.from(
        new IntlWithSegmenter.Segmenter(undefined, { granularity: 'grapheme' }).segment(text),
        (s) => s.segment,
      )
    : Array.from(text)

  const merged: string[] = []
  for (const unit of raw) {
    if (unit === '\u200C' && merged.length > 0) {
      merged[merged.length - 1] += unit
    } else {
      merged.push(unit)
    }
  }
  return merged
}

function normalizePhrase(input: TypewriterPhraseInput): HeroSlogan {
  return typeof input === 'string' ? { line1: input, line2: '' } : input
}

export function useTypewriter({
  phrases,
  typeSpeedMs = 52,
  deleteSpeedMs = 26,
  pauseAfterTypeMs = 2100,
  pauseBeforeNextMs = 280,
}: UseTypewriterOptions) {
  const reducedMotion = usePrefersReducedMotion()

  const parsedPhrases = useMemo(
    () =>
      phrases.map((raw) => {
        const { line1, line2 } = normalizePhrase(raw)
        const line1Clusters = splitGraphemes(line1)
        const line2Clusters = splitGraphemes(line2)
        return {
          line1,
          line2,
          line1Clusters,
          line2Clusters,
          totalLen: line1Clusters.length + line2Clusters.length,
        }
      }),
    [phrases],
  )

  const [phraseIndex, setPhraseIndex] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting' | 'gap'>('typing')

  useEffect(() => {
    if (reducedMotion || parsedPhrases.length === 0) return

    const current = parsedPhrases[phraseIndex % parsedPhrases.length]
    if (!current) return

    let timerId: number | undefined

    const schedule = () => {
      if (timerId !== undefined) window.clearTimeout(timerId)
      if (document.hidden) return

      if (phase === 'typing') {
        if (charCount < current.totalLen) {
          const idx1 = charCount
          const nextChar =
            idx1 < current.line1Clusters.length
              ? (current.line1Clusters[idx1] ?? '')
              : (current.line2Clusters[idx1 - current.line1Clusters.length] ?? '')
          const atLineBoundary =
            current.line2Clusters.length > 0 && idx1 === current.line1Clusters.length
          const jitter = atLineBoundary ? 80 : nextChar === ' ' ? -12 : nextChar === '.' ? 70 : 0
          timerId = window.setTimeout(
            () => {
              const nextCount = charCount + 1
              setCharCount(nextCount)
              if (nextCount >= current.totalLen) setPhase('pausing')
            },
            Math.max(20, typeSpeedMs + jitter),
          )
        } else {
          timerId = window.setTimeout(() => setPhase('pausing'), 0)
        }
      } else if (phase === 'pausing') {
        timerId = window.setTimeout(() => setPhase('deleting'), pauseAfterTypeMs)
      } else if (phase === 'deleting') {
        if (charCount > 0) {
          timerId = window.setTimeout(() => {
            const nextCount = charCount - 1
            setCharCount(nextCount)
            if (nextCount <= 0) setPhase('gap')
          }, deleteSpeedMs)
        } else {
          timerId = window.setTimeout(() => setPhase('gap'), 0)
        }
      } else {
        timerId = window.setTimeout(() => {
          setPhraseIndex((idx) => (idx + 1) % parsedPhrases.length)
          setPhase('typing')
        }, pauseBeforeNextMs)
      }
    }

    schedule()

    const onVisibility = () => {
      if (document.hidden) {
        if (timerId !== undefined) window.clearTimeout(timerId)
      } else {
        schedule()
      }
    }

    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      if (timerId !== undefined) window.clearTimeout(timerId)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [
    charCount,
    deleteSpeedMs,
    parsedPhrases,
    pauseAfterTypeMs,
    pauseBeforeNextMs,
    phase,
    phraseIndex,
    reducedMotion,
    typeSpeedMs,
  ])

  const safeIndex = phraseIndex % Math.max(1, parsedPhrases.length)
  const current = parsedPhrases[safeIndex] ?? parsedPhrases[0]
  const first = parsedPhrases[0]

  const line1Count = current ? Math.min(charCount, current.line1Clusters.length) : 0
  const line2Count = current ? Math.max(0, charCount - current.line1Clusters.length) : 0

  const line1Text = reducedMotion
    ? (first?.line1 ?? '')
    : (current?.line1Clusters.slice(0, line1Count).join('') ?? '')
  const line2Text = reducedMotion
    ? (first?.line2 ?? '')
    : (current?.line2Clusters.slice(0, line2Count).join('') ?? '')

  const hasSecondLine = Boolean((reducedMotion ? first : current)?.line2)
  const activeLine: 1 | 2 =
    hasSecondLine && (reducedMotion || (current && charCount >= current.line1Clusters.length))
      ? 2
      : 1

  const joinTwoLines = (l1: string, l2: string) => (l2 ? `${l1} ${l2}` : l1)

  return {
    line1Text,
    line2Text,
    activeLine,
    displayText: joinTwoLines(line1Text, line2Text),
    activeFullPhrase: reducedMotion
      ? joinTwoLines(first?.line1 ?? '', first?.line2 ?? '')
      : joinTwoLines(current?.line1 ?? '', current?.line2 ?? ''),
    isStatic: reducedMotion,
    isTypingOrDeleting: !reducedMotion && (phase === 'typing' || phase === 'deleting'),
  }
}
