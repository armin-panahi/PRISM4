import { ProjectCard } from '../../../shared/components/ProjectCard'
import { members } from '../../../shared/data/members'
import { projects } from '../../../shared/data/projects'

import { useSearchParams } from 'react-router'
import { searchProjects, filterProjectsByMember, filterProjectsByTags } from '../search-projects'
import { findMember } from '../../../shared/data/selectors'

export function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const searchQuery = searchParams.get('q') ?? ''
  const searchedProjects = searchProjects(projects, searchQuery)
  const memberSlug = searchParams.get('member') ?? ''
  const member = memberSlug ? findMember(memberSlug) : null
  const tags = searchParams.getAll('tag')
  const availableTags = [...new Set(projects.flatMap((project) => project.tags))] // to be shown to user for selection
  const formattedSelectedTags = new Set(tags.map((tag) => tag.toLowerCase().trim())) // came from URL
  // we can filter the searchedProjects by memberand tags if they are present
  let visibleProjects = searchedProjects
  if (memberSlug) visibleProjects = member ? filterProjectsByMember(searchedProjects, member.id) : []
  if (tags.length > 0) visibleProjects = filterProjectsByTags(visibleProjects, tags)

  function updateSearchQuery(value: string) {
    const nextParams = new URLSearchParams(searchParams)
    if (value === '') nextParams.delete('q')
    else nextParams.set('q', value)
    setSearchParams(nextParams, { replace: true })
  }

  function updateMemberSlug(value: string) {
    const nextParams = new URLSearchParams(searchParams)
    if (value === '') nextParams.delete('member')
    else nextParams.set('member', value)
    setSearchParams(nextParams)
  }

  function updateTagFilter(tag: string, checked: boolean) {
    const nextParams = new URLSearchParams(searchParams)
    const formattedTag = tag.toLowerCase().trim()

    if (checked) {
      if (!formattedSelectedTags.has(formattedTag)) nextParams.append('tag', tag)
    } else {
      const remainingTags = tags.filter((value) => value.toLowerCase().trim() !== formattedTag)
      nextParams.delete('tag')
      remainingTags.forEach((value) => nextParams.append('tag', value))
    }

    setSearchParams(nextParams)
  }

  return (
    <section aria-labelledby="page-title">
      <h1 id="page-title" tabIndex={-1}>
        پروژه ها
      </h1>

      <label htmlFor="project-search">جستجو</label>
      <input id="project-search" type="text" value={searchQuery} onChange={(e) => updateSearchQuery(e.target.value)} />
      <label htmlFor="member-filter">فیلتر بر اساس عضو</label>
      <select id="member-filter" value={memberSlug} onChange={(e) => updateMemberSlug(e.target.value)}>
        <option value="">همه عضوها</option>
        {members.map((member) => (
          <option key={member.id} value={member.slug}>
            {member.name}
          </option>
        ))}
      </select>

      <fieldset>
        <legend>فیلتر بر اساس برچسب</legend>
        <small id="tag-filter-hint">پروژه هایی نمایش داده می شوند که حداقل یکی از برچسب های انتخابی را داشته باشند.</small>
        {availableTags.map((tag) => (
          <label key={tag}>
            <input type="checkbox" checked={formattedSelectedTags.has(tag.trim().toLowerCase())} onChange={(event) => updateTagFilter(tag, event.currentTarget.checked)} />
            {tag}
          </label>
        ))}
      </fieldset>

      {projects.length === 0 ? (
        <p>هنوز پروژه ای ثبت نشده است.</p>
      ) : visibleProjects.length === 0 ? (
        <p>پروژه ای مطابق با جستجو یافت نشد.</p>
      ) : (
        <ul>
          {visibleProjects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} members={members.filter((member) => project.memberIds.includes(member.id))} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
