import { useEffect, useRef } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router'

import { BlogShell } from './BlogShell'
import { useEnglish } from './language'

const links = [
  { to: '/', label: 'خانه' },
  { to: '/team', label: 'اعضا' },
  { to: '/projects', label: 'پروژه‌ها' },
  { to: '/blog', label: 'وبلاگ' },
]

function SiteMain({ className }: { className?: string }) {
  const { pathname } = useLocation()
  const english = useEnglish()
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const heading = mainRef.current?.querySelector<HTMLHeadingElement>('h1')
    document.title =
      heading?.dataset.documentTitle ??
      (heading ? heading.textContent + ' | PRISM4' : 'PRISM4')
  }, [pathname, english])

  useEffect(() => {
    const heading = mainRef.current?.querySelector<HTMLHeadingElement>('h1')
    heading?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <main className={className} id="main-content" ref={mainRef} tabIndex={-1}>
      <Outlet />
    </main>
  )
}

/** Functional scaffold; package A owns the final layout and visual design. */
export function SiteLayout() {
  const { pathname } = useLocation()
  if (pathname === '/blog' || pathname.startsWith('/blog/'))
    return (
      <BlogShell>
        <SiteMain />
      </BlogShell>
    )
  return (
    <>
      <a className="skip-link" href="#main-content">
        رفتن به محتوای اصلی
      </a>
      <header className="site-header">
        <div className="container">
          <NavLink to="/" aria-label="PRISM4، خانه">
            PRISM4
          </NavLink>
          <nav aria-label="منوی اصلی">
            <ul>
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} end>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>
      <SiteMain className="container page-content" />
      <footer className="site-footer container">PRISM4</footer>
    </>
  )
}
