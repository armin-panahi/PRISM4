import { useState } from 'react';
import { ResponsiveImage } from '@/shared/components/ui/ResponsiveImage';
import type { CoverVariant, ImageSource } from '@/shared/types';
import { CoverArt } from './CoverArt';

interface CoverImageProps {
  src?: ImageSource;
  variant: CoverVariant;
  sizes?: string;
  alt?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  className?: string;
}

export function CoverImage({
  src,
  variant,
  sizes,
  alt = '',
  loading = 'lazy',
  fetchPriority,
  className,
}: CoverImageProps) {
  const [errored, setErrored] = useState(false);
  if (src && !errored) {
    return (
      <ResponsiveImage
        image={src}
        alt={alt}
        width={1200}
        height={900}
        sizes={sizes}
        loading={loading}
        fetchPriority={fetchPriority}
        onError={() => setErrored(true)}
        className={className}
      />
    );
  }
  return <CoverArt variant={variant} className={className} />;
}
