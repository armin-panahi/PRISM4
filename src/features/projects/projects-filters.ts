import type { Project } from '../../shared/types/content'

// Match either language so URL-backed searches survive a locale switch.
function normalizeSearch(value: string): string {
  return value
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\u064a\u0649]/g, '\u06cc')
    .replace(/\u0643/g, '\u06a9')
    .replace(/\u200c/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function searchProjects<T extends Pick<Project, 'title' | 'summary' | 'english'>>(
  projects: readonly T[],
  query: string,
): readonly T[] {
  const normalized = normalizeSearch(query)
  if (!normalized) return projects
  return projects.filter((project) =>
    [project.title, project.summary, project.english?.title, project.english?.summary].some(
      (value) => value !== undefined && normalizeSearch(value).includes(normalized),
    ),
  )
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
    const key = project.memberIds.length === 1 ? (project.memberIds[0] ?? 'shared') : 'shared'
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
