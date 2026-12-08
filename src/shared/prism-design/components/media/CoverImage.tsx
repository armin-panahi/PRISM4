import { useState } from 'react'
import { ResponsiveImage } from '../ui/ResponsiveImage'
import type { CoverVariant, ImageSource } from '../../types/index'
import { CoverArt } from './CoverArt'

interface CoverImageProps {
  src?: ImageSource
  variant: CoverVariant
  sizes?: string
  alt?: string
  loading?: 'lazy' | 'eager'
  fetchPriority?: 'high' | 'low' | 'auto'
  className?: string
}

export function CoverImage({ src, variant, sizes, alt = '', loading = 'lazy', fetchPriority, className }: CoverImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  if (src && failedSrc !== src.src) {
    return (
      <ResponsiveImage
        key={src.src}
        image={src}
        alt={alt}
        width={1200}
        height={900}
        sizes={sizes}
        loading={loading}
        fetchPriority={fetchPriority}
        onError={() => setFailedSrc(src.src)}
        className={className}
      />
    )
  }
  return <CoverArt variant={variant} className={className} />
}
