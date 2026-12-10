import { useState } from 'react'
import type { ImageSource } from '../../types/index'

interface ResponsiveImageProps {
  image: ImageSource
  alt: string
  sizes?: string | undefined
  width: number
  height: number
  className?: string | undefined
  loading?: 'lazy' | 'eager'
  fetchPriority?: 'high' | 'low' | 'auto' | undefined
  onError?: () => void
}

export function ResponsiveImage({ image, alt, sizes, width, height, className, loading = 'lazy', fetchPriority, onError }: ResponsiveImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  if (failedSrc === image.src) return null

  const img = (
    <img
      src={image.src}
      alt={alt}
      width={image.width ?? width}
      height={image.height ?? height}
      sizes={sizes}
      loading={loading}
      fetchPriority={loading === 'lazy' && fetchPriority === 'high' ? undefined : fetchPriority}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => {
        setFailedSrc(image.src)
        onError?.()
      }}
      className={className}
    />
  )
  if (!image.sources?.length) return img
  return (
    <picture className="contents">
      {image.sources.map((source) => (
        <source key={source.type} type={source.type} srcSet={source.srcSet} sizes={sizes} />
      ))}
      {img}
    </picture>
  )
}
