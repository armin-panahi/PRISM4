import { Fragment } from 'react'
import { projects as canonicalProjects } from '../../../shared/data/projects'
import { useCarousel } from '../../../shared/prism-design/components/carousel/useCarousel'
import { ArrowUpRightIcon, ChevronLeftIcon, ChevronRightIcon, GithubIcon, LayersIcon } from '../../../shared/prism-design/components/icons/index'
import { Avatar } from '../../../shared/prism-design/components/media/Avatar'
import { CoverImage } from '../../../shared/prism-design/components/media/CoverImage'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { IconButton } from '../../../shared/prism-design/components/ui/IconButton'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SmartLink } from '../../../shared/prism-design/components/ui/SmartLink'
import { useProjects, useTeam } from '../../../shared/prism-design/hooks/useContent'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { useMediaQuery } from '../../../shared/prism-design/hooks/useMediaQuery'
import { fmt, formatNumber } from '../../../shared/prism-design/i18n/index'
import { resolveImage } from '../../../shared/prism-design/utils/assets'
import { cn } from '../../../shared/prism-design/utils/cn'
import { homeCopy } from '../data/homeCopy'
import styles from '../pages/Home.module.css'
import sectionStyles from './ProjectsShowcase.module.css'

const MAX_HOME_PROJECTS = 4

function formatHost(url?: string): string | null {
  if (!url) return null
  try {
    return new URL(url).hostname
  } catch {
    return null
  }
}

export function ProjectsShowcase() {
  const { t, dir, locale } = useI18n()
  const copy = homeCopy[locale].projects
  const allProjects = useProjects()
  const projects = allProjects.slice(0, MAX_HOME_PROJECTS)
  const team = useTeam()
  const totalCount = allProjects.length
  const count = projects.length
  const rtl = dir === 'rtl'
  const isMobile = useMediaQuery('(max-width: 767px)')
  const carouselActive = isMobile && count > 1

  const { trackRef, setItemRef, activeIndex, isDragging, prev, next, scrollToIndex, trackProps, onKeyDown } = useCarousel({
    count,
    rtl,
  })

  const countLabel = fmt(totalCount === 1 ? copy.countSingle : copy.countPlural, { n: formatNumber(totalCount, locale) })

  return (
    <Section id="projects" labelledBy="projects-title" tone="alt" className={cn('isolate', sectionStyles.section)}>
      <div aria-hidden="true" className={sectionStyles.atmosphere} />
      <div aria-hidden="true" className={sectionStyles.dotGrid} />
      <span aria-hidden="true" className={cn(styles.spectralHairline, 'pointer-events-none absolute inset-x-0 top-0 opacity-75')} />

      <div className={sectionStyles.header}>
        <div className={sectionStyles.headerLead}>
          <p className={sectionStyles.eyebrow}>
            <span aria-hidden="true" className="border-accent/60 bg-accent/25 size-1.5 shrink-0 rotate-45 border" />
            <span
              aria-hidden="true"
              className="h-px w-6 shrink-0 bg-[linear-gradient(90deg,var(--accent),var(--prism-secondary,#f59a48)_55%,var(--prism-gold,#c68a43))] rtl:bg-[linear-gradient(270deg,var(--accent),var(--prism-secondary,#f59a48)_55%,var(--prism-gold,#c68a43))]"
            />
            <span className={styles.gradientTextAccent}>{t.nav.projects}</span>
            {totalCount > 0 ? (
              <>
                <span aria-hidden="true" className="text-fg-muted">
                  ·
                </span>
                <span className="text-fg-muted font-medium tabular-nums">{countLabel}</span>
              </>
            ) : null}
          </p>
          <h2 id="projects-title" className={sectionStyles.sectionTitle}>
            <span className="text-gradient">{t.projects.title}</span>
          </h2>
          <p className={sectionStyles.sectionSubtitle}>{t.projects.description}</p>
        </div>

        <div className="shrink-0">
          <Button to="/projects" variant="secondary" size="sm" withArrow className={styles.gradientOutlineBtn}>
            {t.projects.viewAll}
          </Button>
        </div>
      </div>

      {count === 0 ? (
        <div className="border-line-strong/80 bg-surface/80 relative grid items-center gap-4 rounded-xl border p-5 sm:p-6 md:grid-cols-[1.25fr_0.75fr]">
          <span aria-hidden="true" className={cn(styles.spectralHairline, 'pointer-events-none absolute inset-x-0 top-0 opacity-85')} />
          <div className="flex min-w-0 items-start gap-4">
            <span aria-hidden="true" className="border-line-strong bg-surface-raised text-accent-text grid size-10 shrink-0 place-items-center rounded-lg border">
              <LayersIcon size={18} />
            </span>
            <div className="min-w-0">
              <h3 className="text-heading text-fg font-semibold break-words">{t.projects.emptyTitle}</h3>
              <p className="text-fg-muted mt-1 max-w-2xl text-sm leading-relaxed sm:text-[0.92rem]">{t.projects.emptyDescription}</p>
            </div>
          </div>
        </div>
      ) : (
        <div
          role={carouselActive ? 'region' : undefined}
          aria-roledescription={carouselActive ? 'carousel' : undefined}
          aria-label={carouselActive ? t.projects.title : undefined}
          onKeyDown={carouselActive ? onKeyDown : undefined}
          className={sectionStyles.carouselShell}
        >
          <div ref={trackRef} {...(carouselActive ? trackProps : {})} data-count={count} data-dragging={isDragging ? 'true' : 'false'} className={cn(sectionStyles.track, 'no-scrollbar')}>
            {projects.map((project, idx) => {
              const meta = canonicalProjects.find((p) => p.id === project.id)
              const contributors = meta ? team.filter((member) => meta.memberIds.includes(member.id)) : []
              const liveHost = formatHost(meta?.links.live)

              return (
                <div
                  key={project.id}
                  ref={setItemRef(idx)}
                  aria-roledescription={carouselActive ? 'slide' : undefined}
                  aria-label={
                    carouselActive
                      ? fmt(t.carousel.status, {
                          current: formatNumber(idx + 1, locale),
                          total: formatNumber(count, locale),
                        })
                      : undefined
                  }
                  className={sectionStyles.slide}
                >
                  <div className={sectionStyles.cardFrame}>
                    <article className={sectionStyles.card}>
                      {/* Uniform Studio Preview Stage */}
                      <div className={sectionStyles.mediaStage}>
                        <SmartLink href={project.href} tabIndex={-1} aria-hidden="true" className={sectionStyles.viewportShell}>
                          <div className={sectionStyles.viewportChrome}>
                            <span className={sectionStyles.chromeFacet}>
                              <LayersIcon size={13} className="text-accent-text shrink-0" />
                              <span dir="ltr" className={sectionStyles.chromeHost}>
                                {liveHost ?? project.id}
                              </span>
                            </span>
                            <ArrowUpRightIcon size={13} className="text-fg-muted shrink-0 rtl:-scale-x-100" />
                          </div>

                          <div className={sectionStyles.viewportMedia}>
                            <CoverImage
                              src={project.image ? { src: project.image } : resolveImage('projects', project.id)}
                              variant={project.cover}
                              loading="lazy"
                              sizes={
                                count === 1
                                  ? '(min-width: 1024px) 44vw, 92vw'
                                  : count === 2 || count === 4
                                    ? '(min-width: 768px) 45vw, 85vw'
                                    : '(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 85vw'
                              }
                              className={sectionStyles.viewportImage}
                            />
                            <div className={sectionStyles.viewportScrim} />
                            <span className={sectionStyles.viewportActionIcon}>
                              <ArrowUpRightIcon size={15} className="rtl:-scale-x-100" />
                            </span>
                          </div>
                        </SmartLink>
                      </div>

                      {/* Project Details, Numbered Development Stages & Metadata */}
                      <div className={sectionStyles.cardBody}>
                        <div className={sectionStyles.cardOverview}>
                          <div className={sectionStyles.metaLine}>
                            <span className={styles.indexNumeral}>{formatNumber(idx + 1, locale, 2)}</span>
                            <span aria-hidden="true">·</span>
                            <span className={sectionStyles.badgeText}>{copy.badge}</span>
                          </div>

                          <h3 dir="auto" className={sectionStyles.projectTitle}>
                            <SmartLink href={project.href} className="hover:text-accent-text transition-colors duration-200 focus-visible:underline">
                              {project.title}
                            </SmartLink>
                          </h3>

                          <p dir="auto" className={sectionStyles.projectSummary}>
                            {project.summary}
                          </p>

                          {meta && meta.learnings.length > 0 ? (
                            <div className={sectionStyles.milestonesBlock}>
                              <span className={sectionStyles.detailHeading}>{copy.milestonesLabel}</span>
                              <ol className={sectionStyles.milestonesList}>
                                {meta.learnings.map((item, stageIdx) => (
                                  <li key={item} className={sectionStyles.milestoneItem}>
                                    <span className={sectionStyles.milestoneNumeral}>{formatNumber(stageIdx + 1, locale, 2)}</span>
                                    <span aria-hidden="true" className={sectionStyles.milestoneDash}>
                                      —
                                    </span>
                                    <span dir="auto" className={sectionStyles.milestoneText}>
                                      {item}
                                    </span>
                                  </li>
                                ))}
                              </ol>
                            </div>
                          ) : null}
                        </div>

                        <div className={sectionStyles.cardFooter}>
                          {contributors.length > 0 ? (
                            <div className={sectionStyles.contributorRow}>
                              <span className={sectionStyles.detailHeading}>{copy.contributorLabel}:</span>
                              <div className={sectionStyles.contributorsList}>
                                {contributors.map((member, mIdx) => (
                                  <Fragment key={member.id}>
                                    {mIdx > 0 ? <span aria-hidden="true">·</span> : null}
                                    <SmartLink
                                      href={`/team/${encodeURIComponent(member.slug)}`}
                                      className="text-fg hover:text-accent-text inline-flex items-center gap-1.5 font-semibold transition-colors"
                                    >
                                      <Avatar name={member.name} size={22} />
                                      <span>{member.name}</span>
                                    </SmartLink>
                                  </Fragment>
                                ))}
                              </div>
                            </div>
                          ) : null}

                          {project.technologies.length > 0 ? (
                            <div className={sectionStyles.stackRow}>
                              <span className={sectionStyles.detailHeading}>{copy.stackLabel}:</span>
                              <ul className={sectionStyles.techList} aria-label={t.a11y.technologies}>
                                {project.technologies.map((tech, techIdx) => (
                                  <Fragment key={tech}>
                                    {techIdx > 0 ? <li aria-hidden="true">·</li> : null}
                                    <li dir="ltr">{tech}</li>
                                  </Fragment>
                                ))}
                              </ul>
                            </div>
                          ) : null}

                          <div className={sectionStyles.actionsRow}>
                            <Button to={project.href} size="sm" withArrow className={cn(styles.gradientPrimaryBtn, 'min-h-11 px-4 text-xs sm:min-h-10 sm:text-sm')}>
                              {t.projects.explore}
                            </Button>

                            {meta?.links.live ? (
                              <a
                                href={meta.links.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={cn(
                                  styles.gradientOutlineBtn,
                                  'text-fg inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-transform active:scale-[0.98] sm:min-h-10 sm:text-sm',
                                )}
                              >
                                <span>{copy.visitLive}</span>
                                <ArrowUpRightIcon size={14} className="text-accent-text rtl:-scale-x-100" />
                              </a>
                            ) : null}

                            {meta?.links.repository ? (
                              <a
                                href={meta.links.repository}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${copy.visitRepo}: ${project.title}`}
                                className="text-fg-muted hover:text-fg inline-flex min-h-11 items-center gap-1.5 px-2 text-xs font-semibold transition-colors sm:min-h-10 sm:text-sm"
                              >
                                <GithubIcon size={15} />
                                <span>{copy.visitRepo}</span>
                              </a>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                </div>
              )
            })}
          </div>

          {count > 1 ? (
            <div className={sectionStyles.carouselBar}>
              <div className="flex min-w-0 items-center gap-3">
                <span className="text-fg-muted shrink-0 text-xs font-medium tabular-nums">
                  {fmt(t.carousel.status, {
                    current: formatNumber(activeIndex + 1, locale, 2),
                    total: formatNumber(count, locale, 2),
                  })}
                </span>
                <div className={sectionStyles.carouselDots}>
                  {projects.map((project, i) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => scrollToIndex(i)}
                      aria-label={fmt(t.carousel.goTo, { n: formatNumber(i + 1, locale) })}
                      aria-current={i === activeIndex ? 'true' : undefined}
                      className={sectionStyles.carouselDotBtn}
                    >
                      <span aria-hidden="true" className={sectionStyles.carouselDot} />
                    </button>
                  ))}
                </div>
              </div>

              <div className={sectionStyles.carouselArrows}>
                <IconButton label={t.carousel.previous} variant="outline" size="sm" onClick={prev}>
                  <ChevronLeftIcon size={18} className="rtl:-scale-x-100" />
                </IconButton>
                <IconButton label={t.carousel.next} variant="outline" size="sm" onClick={next}>
                  <ChevronRightIcon size={18} className="rtl:-scale-x-100" />
                </IconButton>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </Section>
  )
}
