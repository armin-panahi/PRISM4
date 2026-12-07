import { useMemo } from 'react';
import { articlesBase } from '@/shared/data/articles';
import { projectsBase } from '@/shared/data/projects';
import { teamBase } from '@/shared/data/team';
import { useI18n } from '@/shared/hooks/useI18n';
import type { Article, Member, Project, Slide, SlideBase } from '@/shared/types';

export function useTeam(): Member[] {
  const { t } = useI18n();
  return useMemo(
    () =>
      teamBase.map((base) => ({
        ...base,
        ...(t.content.team[base.id] ?? { name: base.id, role: '', bio: '' }),
      })),
    [t],
  );
}

export function useProjects(): Project[] {
  const { t } = useI18n();
  return useMemo(
    () =>
      projectsBase.map((base) => ({
        ...base,
        ...(t.content.projects[base.id] ?? { title: base.id, summary: '' }),
      })),
    [t],
  );
}

export function useArticles(): Article[] {
  const { t } = useI18n();
  return useMemo(
    () =>
      articlesBase.map((base) => {
        const text = t.content.articles[base.id] ?? {
          title: base.id,
          excerpt: '',
          category: '',
        };
        const author = t.content.team[base.authorId]?.name ?? '';
        return { ...base, ...text, author };
      }),
    [t],
  );
}

export function useSlides(bases: SlideBase[]): Slide[] {
  const { t } = useI18n();
  return useMemo(
    () =>
      bases.map((base) => ({
        ...base,
        ...(t.content.slides[base.id] ?? { caption: '', focus: [] }),
      })),
    [bases, t],
  );
}
