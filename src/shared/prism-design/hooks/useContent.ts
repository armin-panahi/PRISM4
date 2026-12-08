import { useMemo } from 'react'
import { members } from '../../data/members'
import { projects } from '../../data/projects'
import { articles } from '../../data/articles'
import { articleText } from '../../data/article-text'
import { useI18n } from './useI18n'
import type { Article, Member, Project, Slide, SlideBase } from '../types'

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

export function useProjects(): Project[] {
  const { t } = useI18n()
  return useMemo(
    () =>
      projects.map((project): Project => ({
        id: project.id,
        title: t.content.projects[project.id]?.title ?? project.title,
        summary: t.content.projects[project.id]?.summary ?? project.summary,
        technologies: [...project.tags],
        image: project.image?.src,
        cover: 'board',
        href: `/projects/${encodeURIComponent(project.id)}`,
      })),
    [t],
  )
}

export function useArticles(): Article[] {
  const { locale, t } = useI18n()
  return useMemo(
    () =>
      [...articles]
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
        .map((article): Article => {
          const text = articleText(article, locale === 'en')
          const author = members.find((member) => member.id === article.authorId)
          const translatedAuthor =
            locale === 'en' ? t.content.team[article.authorId]?.name : undefined
          const words = [
            ...text.paragraphs,
            ...(text.sections ?? []).flatMap((section) => section.paragraphs),
          ]
            .join(' ')
            .trim()
            .split(/\s+/)
            .filter(Boolean).length
          return {
            id: article.slug,
            title: text.title,
            excerpt: text.summary,
            category: text.tags[0] ?? (locale === 'fa' ? 'مقاله' : 'Article'),
            author: translatedAuthor ?? author?.name ?? '',
            authorId: article.authorId,
            publishedAt: article.publishedAt,
            readingMinutes: Math.max(1, Math.ceil(words / 200)),
            image: article.cover,
            cover: 'editorial',
            href: `/blog/${encodeURIComponent(article.slug)}`,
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
