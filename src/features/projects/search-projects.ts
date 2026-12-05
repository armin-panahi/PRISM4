import type { Project } from '../../shared/types/content'

export function searchProjects<T extends Pick<Project, 'title' | 'summary'>>(
  projects: readonly T[],
  query: string,
): readonly T[] {
  if (query) {
    const formatted_query = query.toLowerCase().trim()
    projects = projects.filter((project) => {
      return (
        project.title.toLowerCase().includes(formatted_query) ||
        project.summary.toLowerCase().includes(formatted_query)
      )
    })
  }
  return projects
}

export function filterProjectsByMembers<T extends Pick<Project, 'memberIds'>>(
  projects: readonly T[],
  memberIds: string[],
): readonly T[] {
  void memberIds
  return projects // TODO after test implementation
}

export function filterProjectsByTags<T extends Pick<Project, 'tags'>>(
  projects: readonly T[],
  tags: string[],
): readonly T[] {
  void tags
  return projects // TODO after test implementation
}
