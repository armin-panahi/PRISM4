import { useMemo } from 'react'
import { memberText } from '../../data/member-text'
import { members } from '../../data/members'
import { useI18n } from './useI18n'
import type { Member, Slide, SlideBase } from '../types'

export function useTeam(): Member[] {
  const { t, locale } = useI18n()
  return useMemo(
    () =>
      members.map((member): Member => {
        const translated = memberText(member, locale)
        const contributionRole = t.content.team[member.id]?.role ?? member.projectRole
        return {
          id: member.id,
          slug: member.slug,
          ...(contributionRole !== undefined ? { projectRole: contributionRole } : {}),
          name: translated.name,
          role: contributionRole ?? member.role,
          bio: translated.bio,
          skills: [...member.skills],
          ...(member.avatar ? { image: member.avatar.src } : {}),
          portrait: 'short',
          socials: {
            ...(member.links.github !== undefined ? { github: member.links.github } : {}),
            ...(member.links.linkedin !== undefined ? { linkedin: member.links.linkedin } : {}),
          },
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
