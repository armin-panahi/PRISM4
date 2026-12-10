import { Link, useLocation, useResolvedPath, type LinkProps } from 'react-router'
import { usePrefersReducedMotion } from '../prism-design/hooks/useMediaQuery'

/** Crossfade between routes without animating hash links or query-only filter updates. */
export function RouteLink({ to, relative, viewTransition = true, ...props }: LinkProps) {
  const { pathname } = useLocation()
  const routing = relative === undefined ? {} : { relative }
  const destination = useResolvedPath(to, routing)
  const reducedMotion = usePrefersReducedMotion()
  const supportsTransition = typeof document !== 'undefined' && typeof document.startViewTransition === 'function'
  const changesPage = destination.pathname.replace(/\/+$/, '') !== pathname.replace(/\/+$/, '')

  return <Link {...props} to={to} {...routing} viewTransition={viewTransition && supportsTransition && changesPage && !destination.hash && !reducedMotion} />
}
