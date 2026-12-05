import { ProjectCard } from '../../../shared/components/ProjectCard'
import { members } from '../../../shared/data/members'
import { projects } from '../../../shared/data/projects'

import { useSearchParams } from 'react-router'
import { searchProjects } from '../search-projects'

export function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const searchQuery = searchParams.get('q') ?? ''
  const visibleProjects = searchProjects(projects, searchQuery)
  function updateSearchQuery(value: string) {
    const nextParams = new URLSearchParams(searchParams)
    if (value === '') nextParams.delete('q')
    else nextParams.set('q', value)
    setSearchParams(nextParams, { replace: true })
  }
  return (
    <section aria-labelledby="page-title">
      <h1 id="page-title" tabIndex={-1}>
        پروژه ها
      </h1>
      <label htmlFor="project-search">جستجو</label>
      <input id="project-search" type="text" value={searchQuery} onChange={(e) => updateSearchQuery(e.target.value)} />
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
