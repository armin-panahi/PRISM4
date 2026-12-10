import { useDictionary } from '../../../shared/layouts/language'
import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ChevronDown, SlidersHorizontal } from 'lucide-react'
import styles from './ProjectFilterDrawer.module.css'

interface ProjectFilterDrawerProps {
  children: ReactNode
  actions: ReactNode
  hasFilters: boolean
}

export function ProjectFilterDrawer({ children, actions, hasFilters }: ProjectFilterDrawerProps) {
  const { t } = useDictionary()
  const copy = t.projectUi
  const toolbarRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const [fitsViewport, setFitsViewport] = useState(true)
  const [scrollHidden, setScrollHidden] = useState(false)

  // Small upward gestures reveal the collapsed toolbar; larger downward
  // gestures hide it. Keep the open panel and keyboard navigation accessible.
  useEffect(() => {
    let previousY = Math.max(0, window.scrollY)
    let travel = 0

    function handleScroll() {
      const currentY = Math.max(0, window.scrollY)
      const delta = currentY - previousY
      previousY = currentY

      if (open || currentY <= 64 || toolbarRef.current?.matches(':focus-within')) {
        travel = 0
        setScrollHidden(false)
        return
      }

      if (delta === 0) return
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta

      if (travel <= -6) {
        setScrollHidden(false)
        travel = 0
      } else if (travel >= 24) {
        setScrollHidden(true)
        travel = 0
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [open])

  useEffect(() => {
    const toolbar = toolbarRef.current
    const trigger = triggerRef.current
    const panel = panelRef.current
    if (!open || !toolbar || !trigger || !panel) return

    function updateFit() {
      if (!toolbar || !trigger || !panel) return
      const top = Number.parseFloat(getComputedStyle(toolbar).scrollMarginBlockStart) || 0
      const bottomClearance = window.matchMedia('(width < 48rem)').matches ? 72 : 12
      const availableHeight = (window.visualViewport?.height ?? window.innerHeight) - top - bottomClearance
      const contentHeight = trigger.getBoundingClientRect().height + panel.getBoundingClientRect().height + 12
      setFitsViewport(contentHeight <= availableHeight)
    }

    updateFit()
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(updateFit)
    observer?.observe(trigger)
    observer?.observe(panel)
    window.addEventListener('resize', updateFit)
    window.visualViewport?.addEventListener('resize', updateFit)

    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', updateFit)
      window.visualViewport?.removeEventListener('resize', updateFit)
    }
  }, [open])

  useEffect(() => {
    if (!open || fitsViewport) return
    const trigger = triggerRef.current
    const panel = panelRef.current
    if (!trigger || !panel) return
    const offset = panel.getBoundingClientRect().top - trigger.getBoundingClientRect().bottom - 12
    if (offset < 0) window.scrollBy({ top: offset, behavior: 'instant' })
  }, [open, fitsViewport])

  function closeDrawer() {
    setOpen(false)
    triggerRef.current?.focus({ preventScroll: true })
  }

  return (
    <div
      className={styles.drawerToolbar}
      ref={toolbarRef}
      data-page-flow={open && !fitsViewport}
      data-scroll-hidden={!open && scrollHidden}
      onFocusCapture={() => setScrollHidden(false)}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open && !event.defaultPrevented) {
          event.stopPropagation()
          closeDrawer()
        }
      }}
    >
      <button
        className={styles.drawerTrigger}
        type="button"
        ref={triggerRef}
        aria-controls="project-filter-drawer"
        aria-expanded={open}
        aria-label={hasFilters ? copy.activeFilters : copy.filters}
        onClick={() => {
          setScrollHidden(false)
          setOpen((value) => !value)
        }}
      >
        <SlidersHorizontal size={20} aria-hidden="true" />
        <span>{copy.filters}</span>
        {hasFilters && (
          <span className={styles.filterActive} aria-hidden="true">
            {copy.active}
          </span>
        )}
        <ChevronDown className={styles.drawerChevron} size={18} aria-hidden="true" />
      </button>
      <section className={styles.drawer} id="project-filter-drawer" ref={panelRef} aria-label={copy.filters} hidden={!open}>
        <div className={styles.drawerPanel}>
          {children}
          <div className={styles.drawerActions}>
            {actions}
            <button type="button" className={styles.drawerDone} onClick={closeDrawer}>
              {copy.showResults}
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
