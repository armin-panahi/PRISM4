export type SocialPlatform = 'github' | 'linkedin' | 'twitter' | 'youtube'

export interface SocialLink {
  platform: SocialPlatform
  label: string
  href: string
}

export type PortraitVariant = 'short' | 'long' | 'bun' | 'beard'

export type CoverVariant =
  'editorial' | 'network' | 'board' | 'facets' | 'code' | 'layers' | 'pipeline'

export interface ImageSource {
  src: string
  width?: number
  height?: number
  sources?: Array<{ type: string; srcSet: string }>
}

export interface MemberBase {
  id: string
  portrait: PortraitVariant
  skills: string[]
  socials: Partial<Record<'github' | 'linkedin', string>>
  image?: string
}

export interface SlideBase {
  id: string
  memberId: MemberBase['id']
  accent: string
}

/** Presentation model, derived from the canonical shared Member. */
export interface Member extends MemberBase {
  slug: string
  projectRole?: string
  name: string
  role: string
  bio: string
}

export interface Slide extends SlideBase {
  caption: string
  focus: readonly string[]
}

export type NavId = 'home' | 'team' | 'projects' | 'insights' | 'about'

export interface NavItem {
  id: NavId
  to: string
}

export interface Stat {
  id: 'members' | 'packages' | 'languages'
  value: number
  suffix?: string
}

export interface SiteConfig {
  name: string
  email?: string
  socials: SocialLink[]
  stats: Stat[]
  storyVideoSrc?: string
  storyCaptionsSrc?: string
}
