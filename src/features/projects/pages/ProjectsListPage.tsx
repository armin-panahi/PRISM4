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
        <div className={styles.filterSections} role="group" aria-label="بخش های فیلتر">
          <button type="button" aria-pressed={filterSection === 'general'} onClick={() => setFilterSection('general')}>
            جستجو و عضو
          </button>
          <button type="button" aria-pressed={filterSection === 'tags'} onClick={() => setFilterSection('tags')}>
            برچسب ها
          </button>
        </div>
      )}
      {(!showDrawer || !shortDrawer || filterSection === 'general') && (
        <div className={styles.fields}>
          <div className={styles.field}>
            <label htmlFor="project-search">جستجو</label>
            <input className={styles.control} id="project-search" ref={searchInputRef} type="search" value={searchQuery} onChange={(e) => updateSearchQuery(e.target.value)} />
          </div>
          <div className={styles.field}>
            <label htmlFor="member-filter">فیلتر بر اساس عضو</label>
            <div className={styles.select}>
              <select className={styles.control} id="member-filter" value={memberSlug} onChange={(e) => updateMemberSlug(e.target.value)}>
                <option value="">همه اعضا</option>
                {members.map((member) => (
                  <option key={member.id} value={member.slug}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {(!showDrawer || !shortDrawer || filterSection === 'tags') && (
        <fieldset className={styles.tagFilter}>
          <legend>فیلتر بر اساس برچسب</legend>
          <div className={styles.tagLayout}>
            <div className={styles.field}>
              <label htmlFor="tag-search">جستجوی برچسب</label>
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
              {visibleTags.length === 0 && <p className={styles.noTags}>برچسبی پیدا نشد.</p>}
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
                  قبلی
                </button>
                <span role="status">
                  {(currentTagPage + 1).toLocaleString('fa-IR')} / {tagPageCount.toLocaleString('fa-IR')}
                </span>
                <button type="button" disabled={currentTagPage >= tagPageCount - 1} onClick={() => setTagPage(currentTagPage + 1)}>
                  بعدی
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
          {visibleProjects.length.toLocaleString('fa-IR')} پروژه پیدا شد
        </p>
      )}
      <button className={styles.resetFilters} type="button" onClick={handleResetFilters}>
        <span aria-hidden="true">×</span>
        پاک کردن همه فیلترها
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
      <header className={styles.pageHeader} dir="rtl">
        <p className={styles.pageEyebrow}>نگاهی به مسیر یادگیری تیم</p>
        <h1 id="page-title" ref={headingRef} tabIndex={-1} data-document-title="پروژه ها | PRISM4">
          از ایده تا اجرا، <br className={styles.titleBreak} />
          <span>پروژه های تیم ما</span>.
        </h1>
      </header>

      <div className={styles.layout}>
        {!showDrawer && (
          <aside className={styles.filters} aria-labelledby="project-filters-title">
            <h2 id="project-filters-title" className={styles.filterTitle}>
              فیلتر پروژه ها
            </h2>
            {filterControls}
            {filterActions}
          </aside>
        )}

        <div className={styles.projectResults}>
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
        </div>
      </div>
    </section>
  )
}
