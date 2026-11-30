import { useEffect, useRef } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router'

import { BlogShell } from './BlogShell'

const links = [
  { to: '/', label: 'خانه' },
  { to: '/team', label: 'اعضا' },
  { to: '/projects', label: 'پروژه‌ها' },
  { to: '/blog', label: 'وبلاگ' },
]

/** Functional scaffold; package A owns the final layout and visual design. */
export function SiteLayout() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const heading = mainRef.current?.querySelector<HTMLHeadingElement>('h1')
    document.title = heading ? heading.textContent + ' | PRISM4' : 'PRISM4'
    heading?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [pathname])
  if (pathname === '/blog' || pathname.startsWith('/blog/'))
    return (
      <BlogShell>
        <main id="main-content" ref={mainRef} tabIndex={-1}>
          <Outlet />
        </main>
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
      <main
        className="container page-content"
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
      >
        <Outlet />
      </main>
      <footer className="site-footer container">PRISM4</footer>
    </>
  )
}
