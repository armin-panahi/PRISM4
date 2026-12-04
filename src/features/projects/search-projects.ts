import type { Project } from '../../shared/types/content'

export function searchProjects<T extends Pick<Project, 'title' | 'summary'>>(
  projects: readonly T[],
  query: string,
): readonly T[] {
  void query // TODO: Implement search logic here
  return projects // TODO: Return filtered projects based on the query
}
