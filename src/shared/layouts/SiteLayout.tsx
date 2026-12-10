import { useEffect, useLayoutEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import { BlogShell } from './BlogShell'
import { useEnglish } from './language'
import { DesignProviders } from '../prism-design/layouts/DesignProviders'
import { Navbar } from '../prism-design/layouts/Navbar'
import { Footer } from '../prism-design/layouts/Footer'
import { MobileBottomNav } from '../prism-design/layouts/MobileBottomNav'
import { useTheme } from '../prism-design/hooks/useTheme'
import '@fontsource-variable/geist'
import '../prism-design/styles/prism.css'

function defaultDescription(pathname: string, english: boolean) {
  const team = pathname.replace(/\/+$/, '') === '/team'
  return team
    ? english
      ? 'Meet the PRISM4 team of web developers and designers. Explore our members, their skills, portfolios and professional resumes.'
      : 'با اعضای تیم PRISM4، توسعه‌دهندگان و طراحان وب آشنا شوید و مهارت‌ها، نمونه‌کارها و رزومه‌های حرفه‌ای آن‌ها را مشاهده کنید.'
    : english
      ? 'PRISM4: meet our web development and design team, explore our members, resumes, projects and articles.'
      : 'PRISM4؛ معرفی تیم توسعه و طراحی وب، اعضا، رزومه‌ها، پروژه‌ها و مقالات تیم.'
}

// The layout is the only owner of the document description. Pages may supply
// their own value through data-document-description, just like document titles.
function updateDescription(description: string) {
  let meta = document.head.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'description'
    document.head.append(meta)
  }
  meta.content = description
}

function SiteMain({ className }: { className?: string }) {
  const { pathname, hash, key } = useLocation()
  const english = useEnglish()
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const heading = mainRef.current?.querySelector<HTMLHeadingElement>('h1')
    document.title = heading?.dataset.documentTitle ?? (heading ? heading.textContent + ' | PRISM4' : 'PRISM4')
    const description = mainRef.current?.querySelector<HTMLElement>('[data-document-description]')?.dataset.documentDescription
    updateDescription(description?.trim() ? description : defaultDescription(pathname, english))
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
      if (!target) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
      // Hash links to content move keyboard focus as well as the viewport.
      if (!target.hasAttribute('tabindex') && target.tabIndex < 0) target.tabIndex = -1
      target.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, key])

  // Reset the destination before the browser paints or captures its transition frame.
  useLayoutEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    const heading = mainRef.current?.querySelector<HTMLHeadingElement>('h1')
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.tabIndex = -1
      heading.focus({ preventScroll: true })
    } else {
      mainRef.current?.focus({ preventScroll: true })
    }
  }, [pathname, hash])

  return (
    <main className={className} id="main-content" ref={mainRef} tabIndex={-1}>
      <Outlet />
    </main>
  )
}

function SiteChrome() {
  const { pathname } = useLocation()
  const { theme } = useTheme()
  const blog = pathname === '/blog' || pathname.startsWith('/blog/')
  const home = pathname === '/'
  return (
    <div className="prism-layout" data-design-page={home || blog} data-theme={theme}>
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
export function SiteLayout({
  initialLocale,
}: {
  initialLocale?: 'fa' | 'en'
} = {}) {
  return (
    <DesignProviders initialLocale={initialLocale}>
      <SiteChrome />
    </DesignProviders>
  )
}
