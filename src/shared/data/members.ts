import type { Member } from '../types/content'
import { previewMembers } from './blog-preview'

// Add verified member information after team review.
export const members: readonly Member[] = [
  {
    id: 'amirhossein-feizi',
    slug: 'amirhossein-feizi',
    name: 'امیرحسین فیضی',
    role: 'بلاگ و محتوا',
    bio: '',
    skills: [],
    experience: [],
    education: [],
    links: {},
  },
  ...(import.meta.env.DEV ? previewMembers : []),
]
