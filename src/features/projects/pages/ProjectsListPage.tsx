import { ProjectCard } from '../../../shared/components/ProjectCard'
import { members } from '../../../shared/data/members'
import { projects } from '../../../shared/data/projects'

import { useSearchParams } from 'react-router'
import { searchProjects, filterProjectsByMember } from '../search-projects'
import { findMember } from '../../../shared/data/selectors'

export function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const searchQuery = searchParams.get('q') ?? ''
  const searchedProjects = searchProjects(projects, searchQuery)
  const memberSlug = searchParams.get('member') ?? ''
  const member = memberSlug ? findMember(memberSlug) : null
  // we can filter the searchedProjects by member if memberSlug is present
  let visibleProjects = searchedProjects
  if (memberSlug) visibleProjects = member ? filterProjectsByMember(searchedProjects, member.id) : []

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
