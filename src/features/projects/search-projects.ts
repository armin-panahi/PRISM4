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
  memberIds: string,
): readonly T[] {
  if (memberIds.length > 0) {
    const formatted_memberIds = memberIds.toLowerCase().trim()
    projects = projects.filter((project) => {
      const projectMemberIds = project.memberIds.map((id) => id.toLowerCase().trim())
      return projectMemberIds.includes(formatted_memberIds)
    })
  }
  return projects
}

export function filterProjectsByTags<T extends Pick<Project, 'tags'>>(
  projects: readonly T[],
  tags: string[],
): readonly T[] {
  if (tags.length > 0) {
    const formatted_tags = tags.map((tag) => tag.toLowerCase().trim())
    projects = projects.filter((project) => {
      const projectTags = project.tags.map((tag) => tag.toLowerCase().trim())
      return formatted_tags.some((tag) => projectTags.includes(tag))
    })
  }
  return projects
}
