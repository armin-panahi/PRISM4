import { useMemo } from 'react'
import { members } from '../../data/members'
import { useI18n } from './useI18n'
import type { Member, Slide, SlideBase } from '../types'

export function useTeam(): Member[] {
  const { t, locale } = useI18n()
  return useMemo(
    () =>
      members.map((member): Member => {
        const translated = locale === 'en' ? t.content.team[member.id] : undefined
        return {
          id: member.id,
          slug: member.slug,
          projectRole:
            locale === 'en' ? (translated?.role ?? member.projectRole) : member.projectRole,
          name: translated?.name ?? member.name,
          role: translated?.role ?? member.role,
          bio: translated?.bio ?? member.bio,
          skills: [...member.skills],
          image: member.avatar?.src,
          portrait: 'short',
          socials: { github: member.links.github, linkedin: member.links.linkedin },
        }
      }),
    [locale, t],
  )
}

export function useSlides(bases: readonly SlideBase[]): Slide[] {
  const { t } = useI18n()
  return useMemo(
    () =>
      bases.map((base) => ({
        ...base,
        ...(t.content.slides[base.id] ?? { caption: '', focus: [] }),
      })),
    [bases, t],
  )
}
