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

export function filterProjectsByMember<T extends Pick<Project, 'memberIds'>>(
  projects: readonly T[],
  memberId: string,
): readonly T[] {
  if (memberId) {
    projects = projects.filter((project) => {
      return project.memberIds.includes(memberId)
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
      return formatted_tags.every((tag) => projectTags.includes(tag))
    })
  }
  return projects
}

export function filterProjects<T extends Pick<Project, 'tags' | 'memberIds'>>(
  projects: readonly T[],
  memberId: string,
  tags: string[],
): readonly T[] {
  return filterProjectsByTags(filterProjectsByMember(projects, memberId), tags)
}

// Mix contributors in the unfiltered catalog without changing canonical data order.
export function interleaveProjects<T extends Pick<Project, 'memberIds'>>(
  projects: readonly T[],
): readonly T[] {
  const groups = new Map<string, T[]>()
  for (const project of projects) {
    const key = project.memberIds.length === 1 ? project.memberIds[0] : 'shared'
    const group = groups.get(key) ?? []
    group.push(project)
    groups.set(key, group)
  }

  const mixed: T[] = []
  const queues = [...groups.values()]
  const rounds = Math.max(0, ...queues.map((queue) => queue.length))
  for (let index = 0; index < rounds; index++) {
    for (const queue of queues) {
      const project = queue[index]
      if (project) mixed.push(project)
    }
  }
  return mixed
}

export const DEFAULT_VISIBLE_TAG_COUNT = 6

export function getVisibleTags(
  availableTags: readonly string[],
  query: string,
  selectedTags: readonly string[],
): readonly string[] {
  const normalizedQuery = query.trim().toLowerCase()
  if (normalizedQuery) {
    const matches = availableTags.filter((tag) =>
      tag.trim().toLowerCase().includes(normalizedQuery),
    )
    const exact = matches.find((tag) => tag.trim().toLowerCase() === normalizedQuery)
    const ordered = exact ? [exact, ...matches.filter((tag) => tag !== exact)] : matches
    return ordered.slice(0, DEFAULT_VISIBLE_TAG_COUNT)
  }

  const selected = new Set(selectedTags.map((tag) => tag.trim().toLowerCase()))
  const isSelected = (tag: string) => selected.has(tag.trim().toLowerCase())
  const prioritized = [
    ...availableTags.filter(isSelected),
    ...availableTags.filter((tag) => !isSelected(tag)),
  ]
  return prioritized.slice(0, DEFAULT_VISIBLE_TAG_COUNT)
}
