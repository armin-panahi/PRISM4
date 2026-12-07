import type { ArticleBase, MemberBase, ProjectBase } from '@/shared/types';

export function findMemberById<T extends Pick<MemberBase, 'id'>>(
  members: readonly T[],
  id: string | undefined,
): T | undefined {
  if (!id) return undefined;
  return members.find((member) => member.id === id);
}

export function findProjectById<T extends Pick<ProjectBase, 'id'>>(
  projects: readonly T[],
  id: string | undefined,
): T | undefined {
  if (!id) return undefined;
  return projects.find((project) => project.id === id);
}

export function findArticleById<T extends Pick<ArticleBase, 'id'>>(
  articles: readonly T[],
  id: string | undefined,
): T | undefined {
  if (!id) return undefined;
  return articles.find((article) => article.id === id);
}

export function getArticlesByAuthor<T extends Pick<ArticleBase, 'authorId'>>(
  articles: readonly T[],
  authorId: string | undefined,
): T[] {
  if (!authorId) return [];
  return articles.filter((article) => article.authorId === authorId);
}
