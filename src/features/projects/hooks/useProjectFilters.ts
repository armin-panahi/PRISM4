import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { projects } from '../../../shared/data/projects'
import { findMember } from '../../../shared/data/selectors'
import {
  hasProjectFilters,
  resetProjectFilters,
  updateFilterParam,
  updateTagParams,
} from '../project-filter-params'
import {
  filterProjects,
  getVisibleTags,
  interleaveProjects,
  searchProjects,
} from '../projects-filters'

const availableTags = [...new Set(projects.flatMap((project) => project.tags))]

const mixedProjects = interleaveProjects(projects)

export function useProjectFilters() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [tagSearch, setTagSearch] = useState('')

  const searchQuery = searchParams.get('q') ?? ''
  const memberSlug = searchParams.get('member') ?? ''
  const member = memberSlug ? findMember(memberSlug) : null
  const tags = searchParams.getAll('tag')
  const selectedTags = new Set(tags.map((tag) => tag.trim().toLowerCase()))

  const hasFilters = hasProjectFilters(searchParams)
  const canReset = hasFilters || tagSearch !== ''
  const visibleTags = getVisibleTags(availableTags, tagSearch, tags)
  const hasHiddenTags = !tagSearch.trim() && availableTags.length > visibleTags.length
  const searchedProjects = searchProjects(hasFilters ? projects : mixedProjects, searchQuery)
  const visibleProjects =
    memberSlug && !member ? [] : filterProjects(searchedProjects, member?.id ?? '', tags)

  function isTagSelected(tag: string) {
    return selectedTags.has(tag.trim().toLowerCase())
  }

  function updateSearchQuery(value: string) {
    setSearchParams(updateFilterParam(searchParams, 'q', value), { replace: true })
  }

  function updateMemberSlug(value: string) {
    setSearchParams(updateFilterParam(searchParams, 'member', value))
  }

  function updateTagFilter(tag: string, checked: boolean) {
    setSearchParams(updateTagParams(searchParams, tag, checked))
  }

  function resetFilters() {
    if (hasFilters) setSearchParams(resetProjectFilters(searchParams))
    setTagSearch('')
  }

  return {
    searchQuery,
    memberSlug,
    tagSearch,
    setTagSearch,
    hasFilters,
    canReset,
    visibleTags,
    hasHiddenTags,
    visibleProjects,
    isTagSelected,
    updateSearchQuery,
    updateMemberSlug,
    updateTagFilter,
    resetFilters,
  }
}
