import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { type LinkProps } from 'react-router'
import { RouteLink } from '../../../components/RouteLink'
import { ArrowRightIcon } from '../icons/index'
import { buttonStyles, type ButtonSize, type ButtonVariant } from './buttonStyles'

interface ButtonBase {
  variant?: ButtonVariant
  size?: ButtonSize
  withArrow?: boolean
  leadingIcon?: ReactNode
  fullWidth?: boolean
  className?: string | undefined
  children: ReactNode
}

type AsButton = ButtonBase &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBase> & {
    to?: undefined
    href?: undefined
  }
type AsRouterLink = ButtonBase & Omit<LinkProps, keyof ButtonBase> & { to: LinkProps['to']; href?: undefined }
type AsAnchor = ButtonBase &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBase> & {
    href: string
    to?: undefined
  }

export type ButtonProps = AsButton | AsRouterLink | AsAnchor

export type { ButtonSize, ButtonVariant }

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', withArrow = false, leadingIcon, fullWidth = false, className, children, ...rest } = props
  const classes = buttonStyles(variant, size, fullWidth, className)
  const content = (
    <>
      {leadingIcon}
      <span>{children}</span>
      {withArrow ? (
        <ArrowRightIcon size={size === 'sm' ? 16 : 18} className="transition-transform duration-300 group-hover/btn:translate-x-1 rtl:-scale-x-100 rtl:group-hover/btn:-translate-x-1" />
      ) : null}
    </>
  )

  if (rest.to !== undefined) {
    const { to, ...linkRest } = rest
    return (
      <RouteLink to={to} className={classes} {...linkRest}>
        {content}
      </RouteLink>
    )
  }

  if (rest.href !== undefined) {
    const { href, ...anchorRest } = rest
    const external = /^https?:\/\//.test(href)
    return (
      <a href={href} className={classes} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : null)} {...anchorRest}>
        {content}
      </a>
    )
  }

  const { type = 'button', ...buttonRest } = rest
  return (
    <button type={type} className={classes} {...buttonRest}>
      {content}
    </button>
  )
}
