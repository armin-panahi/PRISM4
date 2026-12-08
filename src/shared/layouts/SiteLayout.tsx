import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { BlogShell } from './BlogShell'
import { useEnglish } from './language'
import { DesignProviders } from '../prism-design/layouts/DesignProviders'
import { Navbar } from '../prism-design/layouts/Navbar'
import { Footer } from '../prism-design/layouts/Footer'
import { MobileBottomNav } from '../prism-design/layouts/MobileBottomNav'
import '@fontsource-variable/geist'
import '../prism-design/styles/prism.css'

function SiteMain({ className }: { className?: string }) {
  const { pathname, hash, key } = useLocation()
  const english = useEnglish()
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const heading = mainRef.current?.querySelector<HTMLHeadingElement>('h1')
    document.title = heading?.dataset.documentTitle ?? (heading ? heading.textContent + ' | PRISM4' : 'PRISM4')
  }, [pathname, english])

  useEffect(() => {
    if (!hash) return
    let targetId: string
    try {
      targetId = decodeURIComponent(hash.slice(1))
    } catch {
      return
    }
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(targetId)
      if (target) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
        if (targetId === 'main-content') target.focus({ preventScroll: true })
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, key])

  useEffect(() => {
    if (hash) return
    const heading = mainRef.current?.querySelector<HTMLHeadingElement>('h1')
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.tabIndex = -1
      heading.focus({ preventScroll: true })
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <main className={className} id="main-content" ref={mainRef} tabIndex={-1}>
      <Outlet />
    </main>
  )
}

function SiteChrome() {
  const { pathname } = useLocation()
  const blog = pathname === '/blog' || pathname.startsWith('/blog/')
  const home = pathname === '/'
  return (
    <div className="prism-layout" data-design-page={home || blog}>
      <div className="prism-design">
        <Navbar />
      </div>
      <div className="prism-layout-body">
        {blog ? (
          <BlogShell>
            <SiteMain />
          </BlogShell>
        ) : (
          <SiteMain className={home ? 'prism-design prism-home-main' : 'container page-content'} />
        )}
      </div>
      <div className="prism-design">
        <Footer />
        <MobileBottomNav />
      </div>
    </div>
  )
}

/** Preserve the existing route tree and Outlet. Only package A's visual shell changes. */
export function SiteLayout() {
  return (
    <DesignProviders>
      <SiteChrome />
    </DesignProviders>
  )
}
