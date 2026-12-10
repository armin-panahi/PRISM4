import prismMark from '../../../../assets/brand/prism4-logo-128.webp'

export function PrismMark({ size = 28, className }: { size?: number; className?: string | undefined }) {
  return <img src={prismMark} alt="" aria-hidden="true" width={size} height={size} className={className} decoding="async" />
}
