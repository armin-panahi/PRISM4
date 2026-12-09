import type { ReactNode } from 'react'

const PERSIAN_PREFIX = /^(?:\u0645\u06cc|\u0646\u0645\u06cc)$/u
const PERSIAN_SUFFIX = /^(?:\u0647\u0627(?:\u06cc(?:\u06cc|\u0645|\u062a|\u0634|\u0645\u0627\u0646|\u062a\u0627\u0646|\u0634\u0627\u0646)?)?|\u062a\u0631(?:\u06cc\u0646)?)[\p{P}]*$/u
const PERSIAN_START = /^[\u0621-\u064a\u0671-\u06d3]/u
const PERSIAN_END = /[\u0621-\u064a\u0671-\u06d3]$/u

/** Accent logical words while preserving the original title and half-spaces. */
export function CardTitleWords({ title }: { title: string }) {
  const words: { start: number; end: number }[] = []

  for (const match of Array.from(title.matchAll(/\S+/gu))) {
    const part = match[0]
    if (!/[\p{L}\p{N}]/u.test(part)) continue
    const start = match.index
    const end = start + part.length
    const previous = words[words.length - 1]
    const previousText = previous ? title.slice(previous.start, previous.end) : ''

    // A real ZWNJ is not whitespace. Also group common Persian affixes
    // written with a regular space, without modifying the canonical title.
    if (
      previous &&
      /^\s+$/u.test(title.slice(previous.end, start)) &&
      ((PERSIAN_PREFIX.test(previousText) && PERSIAN_START.test(part)) || (PERSIAN_END.test(previousText) && PERSIAN_SUFFIX.test(part)))
    ) {
      previous.end = end
    } else {
      words.push({ start, end })
    }
  }

  const content: ReactNode[] = []
  let cursor = 0

  words.forEach(({ start, end }, index) => {
    content.push(title.slice(cursor, start))
    const word = title.slice(start, end)
    content.push(
      index % 2 === 1 ? (
        <span key={start} className="text-accent-text">
          {word}
        </span>
      ) : (
        word
      ),
    )
    cursor = end
  })

  content.push(title.slice(cursor))
  return content
}
