import { fmt, formatNumber } from '../../../shared/prism-design/i18n'
import { memberText } from '../../../shared/data/member-text'
import { useDictionary } from '../../../shared/layouts/language'
import { useRef, useState, type KeyboardEvent } from 'react'
import { MemberCard } from '../../../shared/components/MemberCard'
import type { Member } from '../../../shared/types/content'
import styles from './ProjectMemberCarousel.module.css'

export function ProjectMemberCarousel({ members }: { members: readonly Member[] }) {
  const { t, locale } = useDictionary()
  const copy = t.projectUi
  const trackRef = useRef<HTMLUListElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const count = members.length

  function goTo(index: number) {
    const track = trackRef.current
    if (!track || count < 2) return
    const next = (index + count) % count
    const slide = track.children[next]
    if (!slide) return
    const rtl = getComputedStyle(track).direction === 'rtl'
    const trackRect = track.getBoundingClientRect()
    const slideRect = slide.getBoundingClientRect()
    const delta = rtl ? slideRect.right - trackRect.right : slideRect.left - trackRect.left
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({ left: track.scrollLeft + delta, behavior: reduced ? 'instant' : 'smooth' })
    setActiveIndex(next)
  }

  function handleScroll() {
    const track = trackRef.current
    if (!track) return
    const rtl = getComputedStyle(track).direction === 'rtl'
    const rect = track.getBoundingClientRect()
    let closest = 0
    let minDistance = Infinity
    Array.from(track.children).forEach((slide, index) => {
      const bounds = slide.getBoundingClientRect()
      const distance = Math.abs(rtl ? bounds.right - rect.right : bounds.left - rect.left)
      if (distance < minDistance) {
        closest = index
        minDistance = distance
      }
    })
    setActiveIndex(closest)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (count < 2 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
    switch (event.key) {
      case 'ArrowRight':
        goTo(activeIndex + (rtl ? -1 : 1))
        break
      case 'ArrowLeft':
        goTo(activeIndex + (rtl ? 1 : -1))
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
  }

  const [firstMember] = members
  if (!firstMember) return null
  if (count === 1)
    return (
      <div className={styles.single}>
        <MemberCard member={firstMember} />
      </div>
    )

  return (
    <div className={styles.carousel} role="group" aria-roledescription={copy.carousel} aria-label={copy.contributors} onKeyDown={handleKeyDown}>
      <ul className={styles.track} ref={trackRef} onScroll={handleScroll} tabIndex={0} aria-label={copy.memberSlides}>
        {members.map((member, index) => (
          <li key={member.id} className={styles.slide} aria-label={fmt(copy.memberPosition, { index: formatNumber(index + 1, locale), count: formatNumber(count, locale) })}>
            <MemberCard member={member} />
          </li>
        ))}
      </ul>
      <div className={styles.controls}>
        <div className={styles.position}>
          <span className={styles.count} aria-live="polite">
            {formatNumber(activeIndex + 1, locale, 2)} / {formatNumber(count, locale, 2)}
          </span>
          <div className={styles.dots}>
            {members.map((member, index) => (
              <button
                key={member.id}
                type="button"
                aria-label={fmt(copy.showMember, { name: memberText(member, locale).name })}
                aria-current={activeIndex === index ? 'true' : undefined}
                onClick={() => goTo(index)}
              >
                <span aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <div className={styles.arrows}>
          <button type="button" aria-label={copy.previousMember} onClick={() => goTo(activeIndex - 1)}>
            <span aria-hidden="true">→</span>
          </button>
          <button type="button" aria-label={copy.nextMember} onClick={() => goTo(activeIndex + 1)}>
            <span aria-hidden="true">←</span>
          </button>
        </div>
      </div>
    </div>
  )
}
