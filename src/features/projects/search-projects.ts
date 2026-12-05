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
