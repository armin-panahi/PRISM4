import { useState } from 'react';
import type { ImageSource } from '@/shared/types';

interface ResponsiveImageProps {
  image: ImageSource;
  alt: string;
  sizes?: string;
  width: number;
  height: number;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  onError?: () => void;
}

export function ResponsiveImage({
  image,
  alt,
  sizes,
  width,
  height,
  className,
  loading = 'lazy',
  fetchPriority,
  onError,
}: ResponsiveImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;

  const img = (
    <img
      src={image.src}
      alt={alt}
      width={image.width ?? width}
      height={image.height ?? height}
      sizes={sizes}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => {
        setFailed(true);
        onError?.();
      }}
      className={className}
    />
  );
  if (!image.sources?.length) return img;
  return (
    <picture className="contents">
      {image.sources.map((source) => (
        <source
          key={source.type}
          type={source.type}
          srcSet={source.srcSet}
          sizes={sizes}
        />
      ))}
      {img}
    </picture>
  );
}
