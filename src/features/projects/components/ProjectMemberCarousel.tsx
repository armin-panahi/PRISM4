import { useRef, useState, type KeyboardEvent } from 'react'
import { MemberCard } from '../../../shared/components/MemberCard'
import type { Member } from '../../../shared/types/content'
import styles from './ProjectMemberCarousel.module.css'

export function ProjectMemberCarousel({ members }: { members: readonly Member[] }) {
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

  if (count === 0) return null
  if (count === 1)
    return (
      <div className={styles.single}>
        <MemberCard member={members[0]} />
      </div>
    )

  return (
    <div className={styles.carousel} role="group" aria-roledescription="کاروسل" aria-label="اعضای پروژه" onKeyDown={handleKeyDown}>
      <ul className={styles.track} ref={trackRef} onScroll={handleScroll} tabIndex={0} aria-label="اسلایدهای اعضا">
        {members.map((member, index) => (
          <li key={member.id} className={styles.slide} aria-label={`عضو ${(index + 1).toLocaleString('fa-IR')} از ${count.toLocaleString('fa-IR')}`}>
            <MemberCard member={member} />
          </li>
        ))}
      </ul>
      <div className={styles.controls}>
        <div className={styles.position}>
          <span className={styles.count} aria-live="polite">
            {(activeIndex + 1).toLocaleString('fa-IR', { minimumIntegerDigits: 2 })} / {count.toLocaleString('fa-IR', { minimumIntegerDigits: 2 })}
          </span>
          <div className={styles.dots}>
            {members.map((member, index) => (
              <button key={member.id} type="button" aria-label={`نمایش ${member.name}`} aria-current={activeIndex === index ? 'true' : undefined} onClick={() => goTo(index)}>
                <span aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <div className={styles.arrows}>
          <button type="button" aria-label="عضو قبلی" onClick={() => goTo(activeIndex - 1)}>
            <span aria-hidden="true">→</span>
          </button>
          <button type="button" aria-label="عضو بعدی" onClick={() => goTo(activeIndex + 1)}>
            <span aria-hidden="true">←</span>
          </button>
        </div>
      </div>
    </div>
  )
}
