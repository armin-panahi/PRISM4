import { ProjectCard } from '../../../shared/components/ProjectCard'
import { members } from '../../../shared/data/members'
import { projects } from '../../../shared/data/projects'

import { useLocation, useNavigationType, useSearchParams } from 'react-router'
import { useEffect, useRef, useState } from 'react'
import { filterProjects, getVisibleTags, searchProjects } from '../projects-filters'
import { findMember } from '../../../shared/data/selectors'
import { hasProjectFilters, resetProjectFilters, updateFilterParam, updateTagParams } from '../project-filter-params'
import styles from './ProjectsListPage.module.css'

export function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [tagSearch, setTagSearch] = useState('') // for filtering the available tags to show to user
  const searchInputRef = useRef<HTMLInputElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const { key, state } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    if (navigationType === 'POP' || state?.scrollToProjectsTop !== true) return

    headingRef.current?.focus({ preventScroll: true })
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, left: 0, behavior: prefersReducedMotion ? 'instant' : 'smooth' })
  }, [key, state, navigationType])

  const searchQuery = searchParams.get('q') ?? ''
  const searchedProjects = searchProjects(projects, searchQuery)
  const memberSlug = searchParams.get('member') ?? ''
  const member = memberSlug ? findMember(memberSlug) : null
  const tags = searchParams.getAll('tag')
  const availableTags = [...new Set(projects.flatMap((project) => project.tags))] // to be shown to user for selection
  const formattedSelectedTags = new Set(tags.map((tag) => tag.toLowerCase().trim())) // came from URL
  const hasFilters = hasProjectFilters(searchParams)
  const canReset = hasFilters || tagSearch !== ''

  const visibleTags = getVisibleTags(availableTags, tagSearch, tags)
  const hasHiddenTags = !tagSearch.trim() && availableTags.length > visibleTags.length
  const visibleProjects = memberSlug && !member ? [] : filterProjects(searchedProjects, member?.id ?? '', tags)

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
    if (hasProjectFilters(searchParams)) setSearchParams(resetProjectFilters(searchParams))
    setTagSearch('')
    searchInputRef.current?.focus()
  }

  return (
    <section className={styles.page} aria-labelledby="page-title">
      <h1 id="page-title" ref={headingRef} tabIndex={-1}>
        پروژه ها
      </h1>

      <div className={styles.filters}>
        <div className={styles.fields}>
          <div className={styles.field}>
            <label htmlFor="project-search">جستجو</label>
            <input className={styles.control} id="project-search" ref={searchInputRef} type="text" value={searchQuery} onChange={(e) => updateSearchQuery(e.target.value)} />
          </div>
          <div className={styles.field}>
            <label htmlFor="member-filter">فیلتر بر اساس عضو</label>
            <div className={styles.select}>
              <select className={styles.control} id="member-filter" value={memberSlug} onChange={(e) => updateMemberSlug(e.target.value)}>
                <option value="">همه عضوها</option>
                {members.map((member) => (
                  <option key={member.id} value={member.slug}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <fieldset className={styles.tagFilter} aria-describedby="tag-filter-hint">
          <legend>فیلتر بر اساس برچسب</legend>
          <small id="tag-filter-hint" className={styles.tagHint}>
            پروژه هایی نمایش داده می شوند که <strong>حداقل یکی</strong> از برچسب های انتخابی را داشته باشند.
          </small>
          <div className={styles.tagLayout}>
            <div className={styles.field}>
              <label htmlFor="tag-search">جستجوی برچسب</label>
              <input className={styles.control} id="tag-search" type="search" value={tagSearch} onChange={(event) => setTagSearch(event.currentTarget.value)} />
            </div>
            <div className={styles.tagOptions}>
              {visibleTags.length === 0 && <p className={styles.noTags}>برچسبی پیدا نشد.</p>}
              {visibleTags.map((tag) => {
                const selected = formattedSelectedTags.has(tag.trim().toLowerCase())
                return (
                  <button className={styles.tagOption} key={tag} type="button" role="switch" aria-checked={selected} onClick={() => updateTagFilter(tag, !selected)}>
                    <bdi>{tag}</bdi>
                    <span className={styles.track} aria-hidden="true" />
                  </button>
                )
              })}
            </div>
          </div>
          {hasHiddenTags && (
            <small className={styles.tagSearchHint}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m16 16 4 4" />
              </svg>
              <span>
                برای مشاهده سایر برچسب ها <strong>جستجو کنید.</strong>
              </span>
            </small>
          )}
        </fieldset>
      </div>

      {canReset && (
        <div className={styles.resultsToolbar}>
          {hasFilters && (
            <p className={styles.resultCount} role="status">
              {visibleProjects.length.toLocaleString('fa-IR')} پروژه پیدا شد
            </p>
          )}
          <button className={styles.resetFilters} type="button" onClick={resetFilters}>
            <span aria-hidden="true">×</span>
            پاک کردن همه فیلترها
          </button>
        </div>
      )}

      {projects.length === 0 ? (
        <p className={styles.empty}>هنوز پروژه ای ثبت نشده است.</p>
      ) : visibleProjects.length === 0 ? (
        <p className={styles.empty}>هیچ پروژه ای با فیلترهای انتخاب شده یافت نشد.</p>
      ) : (
        <ul className={styles.results}>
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
