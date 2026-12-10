import type { AnchorHTMLAttributes } from 'react'
import { RouteLink } from '../../../components/RouteLink'

export function SmartLink({ href, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    )
  }
  return (
    <RouteLink to={href} {...props}>
      {children}
    </RouteLink>
  )
}
