import { formatNumber } from '../../../shared/prism-design/i18n'
import { memberText } from '../../../shared/data/member-text'
import { useDictionary } from '../../../shared/layouts/language'
import { ProjectCard } from '../../../shared/components/ProjectCard'
import { members } from '../../../shared/data/members'
import { projects } from '../../../shared/data/projects'
import { useLocation, useNavigationType } from 'react-router'
import { useEffect, useRef, useState } from 'react'
import { useProjectFilters } from '../hooks/useProjectFilters'
import { useMediaQuery } from '../../../shared/prism-design/hooks/useMediaQuery'
import { ProjectFilterDrawer } from '../components/ProjectFilterDrawer'
import styles from './ProjectsListPage.module.css'

export function ProjectsPage() {
  const { t, locale } = useDictionary()
  const copy = t.projectUi
  const { searchQuery, memberSlug, tagSearch, setTagSearch, hasFilters, canReset, visibleTags, visibleProjects, isTagSelected, updateSearchQuery, updateMemberSlug, updateTagFilter, resetFilters } =
    useProjectFilters()
  const showDrawer = useMediaQuery('(width < 64rem), (max-height: 37.25rem)')
  const shortDrawer = useMediaQuery('(max-height: 37.5rem)')
  const veryShortDrawer = useMediaQuery('(max-height: 28rem)')
  const [filterSection, setFilterSection] = useState<'general' | 'tags'>('general')
  const [tagPage, setTagPage] = useState(0)
  const tagPageSize = shortDrawer ? (veryShortDrawer ? 2 : 4) : 6
  const tagPageCount = Math.max(1, Math.ceil(visibleTags.length / tagPageSize))
  const currentTagPage = Math.min(tagPage, tagPageCount - 1)
  const displayedTags = showDrawer ? visibleTags.slice(currentTagPage * tagPageSize, (currentTagPage + 1) * tagPageSize) : visibleTags
  const tagSearchRef = useRef<HTMLInputElement>(null)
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

  function handleResetFilters() {
    resetFilters()
    setTagPage(0)
    if (showDrawer && shortDrawer && filterSection === 'tags') tagSearchRef.current?.focus()
    else searchInputRef.current?.focus()
  }

  const filterControls = (
    <>
      {showDrawer && shortDrawer && (
        <div className={styles.filterSections} role="group" aria-label={copy.filterSections}>
          <button type="button" aria-pressed={filterSection === 'general'} onClick={() => setFilterSection('general')}>
            {copy.searchAndMember}
          </button>
          <button type="button" aria-pressed={filterSection === 'tags'} onClick={() => setFilterSection('tags')}>
            {copy.tags}
          </button>
        </div>
      )}
      {(!showDrawer || !shortDrawer || filterSection === 'general') && (
        <div className={styles.fields}>
          <div className={styles.field}>
            <label htmlFor="project-search">{copy.search}</label>
            <input className={styles.control} id="project-search" ref={searchInputRef} type="search" value={searchQuery} onChange={(e) => updateSearchQuery(e.target.value)} />
          </div>
          <div className={styles.field}>
            <label htmlFor="member-filter">{copy.memberFilter}</label>
            <div className={styles.select}>
              <select className={styles.control} id="member-filter" value={memberSlug} onChange={(e) => updateMemberSlug(e.target.value)}>
                <option value="">{copy.allMembers}</option>
                {members.map((member) => (
                  <option key={member.id} value={member.slug}>
                    {memberText(member, locale).name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {(!showDrawer || !shortDrawer || filterSection === 'tags') && (
        <fieldset className={styles.tagFilter}>
          <legend>{copy.tagFilter}</legend>
          <div className={styles.tagLayout}>
            <div className={styles.field}>
              <label htmlFor="tag-search">{copy.tagSearch}</label>
              <input
                className={styles.control}
                id="tag-search"
                ref={tagSearchRef}
                type="search"
                value={tagSearch}
                onChange={(event) => {
                  setTagSearch(event.currentTarget.value)
                  setTagPage(0)
                }}
              />
            </div>
            <div className={styles.tagOptions}>
              {visibleTags.length === 0 && <p className={styles.noTags}>{copy.noTags}</p>}
              {displayedTags.map((tag) => {
                const selected = isTagSelected(tag)
                return (
                  <button className={styles.tagOption} key={tag} type="button" role="switch" aria-checked={selected} onClick={() => updateTagFilter(tag, !selected)}>
                    <bdi>{tag}</bdi>
                    <span className={styles.track} aria-hidden="true" />
                  </button>
                )
              })}
            </div>
            {showDrawer && tagPageCount > 1 && (
              <div className={styles.tagPagination}>
                <button type="button" disabled={currentTagPage === 0} onClick={() => setTagPage(currentTagPage - 1)}>
                  {copy.previous}
                </button>
                <span role="status">
                  {formatNumber(currentTagPage + 1, locale)} / {formatNumber(tagPageCount, locale)}
                </span>
                <button type="button" disabled={currentTagPage >= tagPageCount - 1} onClick={() => setTagPage(currentTagPage + 1)}>
                  {copy.next}
                </button>
              </div>
            )}
          </div>
        </fieldset>
      )}
    </>
  )

  const filterActions = canReset && (
    <div className={styles.resultsToolbar}>
      {hasFilters && (
        <p className={styles.resultCount} role="status">
          {formatNumber(visibleProjects.length, locale)} {copy.found}
        </p>
      )}
      <button className={styles.resetFilters} type="button" onClick={handleResetFilters}>
        <span aria-hidden="true">×</span>
        {copy.reset}
      </button>
    </div>
  )

  return (
    <section className={showDrawer ? [styles.page, styles.responsive].join(' ') : styles.page} data-page="projects" aria-labelledby="page-title">
      {showDrawer && (
        <ProjectFilterDrawer hasFilters={hasFilters} actions={filterActions}>
          {filterControls}
        </ProjectFilterDrawer>
      )}
      <header className={styles.pageHeader} dir={locale === 'fa' ? 'rtl' : 'ltr'}>
        <p className={styles.pageEyebrow}>{copy.eyebrow}</p>
        <h1 id="page-title" ref={headingRef} tabIndex={-1} data-document-title={copy.pageTitle}>
          {copy.headingLead}
          <br className={styles.titleBreak} />
          <span>{copy.headingAccent}</span>.
        </h1>
      </header>

      <div className={styles.layout}>
        {!showDrawer && (
          <aside className={styles.filters} aria-labelledby="project-filters-title">
            <h2 id="project-filters-title" className={styles.filterTitle}>
              {copy.filters}
            </h2>
            {filterControls}
            {filterActions}
          </aside>
        )}

        <div className={styles.projectResults}>
          {projects.length === 0 ? (
            <p className={styles.empty}>{copy.empty}</p>
          ) : visibleProjects.length === 0 ? (
            <p className={styles.empty}>{copy.noResults}</p>
          ) : (
            <ul className={styles.results}>
              {visibleProjects.map((project) => (
                <li key={project.id}>
                  <ProjectCard project={project} members={members.filter((member) => project.memberIds.includes(member.id))} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}
