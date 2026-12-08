import { useState } from 'react'
import { ResponsiveImage } from '../ui/ResponsiveImage'
import type { Member } from '../../types/index'
import { resolveImage } from '../../utils/assets'
import { cn } from '../../utils/cn'
import { PortraitArt } from './PortraitArt'

interface MemberPhotoProps {
  member: Member
  accent?: string
  className?: string
  loading?: 'lazy' | 'eager'
  fetchPriority?: 'high' | 'low' | 'auto'
  sizes?: string
  blend?: boolean
}

export function MemberPhoto({ member, accent, className, loading = 'lazy', fetchPriority, sizes, blend = false }: MemberPhotoProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const image = member.image ? { src: member.image } : resolveImage('team', member.id)
  if (image && failedSrc !== image.src) {
    return (
      <ResponsiveImage
        key={image.src}
        image={image}
        alt={member.name}
        width={800}
        height={1000}
        sizes={sizes}
        loading={loading}
        fetchPriority={fetchPriority}
        onError={() => setFailedSrc(image.src)}
        className={cn(className, blend && 'photo-blend')}
      />
    )
  }
  return <PortraitArt variant={member.portrait} cutout={blend} accent={accent} className={className} />
}
