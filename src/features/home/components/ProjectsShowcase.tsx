import type { ReactNode } from 'react'
import { ProjectCard } from '../../../shared/components/ProjectCard'
import { members } from '../../../shared/data/members'
import { projects } from '../../../shared/data/projects'
import type { Project } from '../../../shared/types/content'
import { Carousel } from '../../../shared/prism-design/components/carousel/Carousel'
import { LayersIcon } from '../../../shared/prism-design/components/icons/index'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SectionBackdrop } from '../../../shared/prism-design/components/ui/SectionBackdrop'
import { SectionHeader } from '../../../shared/prism-design/components/ui/SectionHeader'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { HomeSectionTitle } from './HomeSectionTitle'

const previewProjects = projects.slice(0, 6)

export function ProjectsShowcase() {
  const { t, locale } = useI18n()
  const renderProject = (project: Project) => <ProjectCard project={project} members={members.filter((member) => project.memberIds.includes(member.id))} />

  const renderHeader = (controls: ReactNode) => (
    <Reveal kind="clipReveal" className="min-w-0">
      <SectionHeader
        compact
        className="home-carousel-header"
        id="projects-title"
        eyebrow={t.nav.projects}
        title={<HomeSectionTitle title={t.projects.title} accent={locale === 'fa' ? 'last-word' : 'second-word'} />}
        action={
          <div className="home-carousel-actions">
            {controls}
            <Button to="/projects" variant="secondary" size="sm" withArrow>
              {t.projects.viewAll}
            </Button>
          </div>
        }
      />
    </Reveal>
  )

  return (
    <Section id="projects" labelledBy="projects-title" tone="alt" className="cv-auto isolate overflow-x-clip [--spacing-section:clamp(1.5rem,3.5svh,3rem)]">
      <SectionBackdrop variant="projects" />
      {previewProjects.length === 0 ? renderHeader(null) : null}

      {previewProjects.length === 0 ? (
        <Reveal delay={60} kind="prismRise" className="min-w-0">
          <div className="prism-frame rounded-card min-w-0 p-px">
            <div className="bg-surface/94 relative grid items-center gap-6 overflow-hidden rounded-[calc(var(--radius-card)-1px)] p-5 sm:p-8 md:grid-cols-[1.25fr_0.75fr]">
              <span aria-hidden="true" className="border-accent/55 pointer-events-none absolute start-3.5 top-3.5 size-3 border-s border-t" />
              <span aria-hidden="true" className="border-accent/55 pointer-events-none absolute end-3.5 bottom-3.5 size-3 border-e border-b" />
              <div className="flex min-w-0 items-start gap-4">
                <span
                  aria-hidden="true"
                  className="border-line-strong bg-surface-raised text-accent-text grid size-11 shrink-0 place-items-center rounded-xl border shadow-[inset_0_1px_0_rgb(255_255_255/0.1)]"
                >
                  <LayersIcon size={20} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-heading text-fg font-semibold break-words">{t.projects.emptyTitle}</h3>
                  <p className="text-fg-muted mt-1.5 max-w-2xl text-sm leading-relaxed sm:text-[0.9375rem]">{t.projects.emptyDescription}</p>
                </div>
              </div>

              <div aria-hidden="true" className="border-line/70 bg-canvas/45 relative hidden h-28 items-center justify-center overflow-hidden rounded-xl border md:flex">
                <svg viewBox="0 0 240 100" fill="none" className="h-full w-48 opacity-80">
                  <path d="M120 12 192 88H48Z" className="stroke-accent/45" />
                  <path d="M120 30 166 78H74Z" className="stroke-indigo-400/35" strokeDasharray="3 5" />
                  <line x1="20" y1="50" x2="220" y2="50" className="stroke-line-strong" />
                  <circle cx="120" cy="50" r="3" fill="#ff7200" />
                </svg>
              </div>
            </div>
          </div>
        </Reveal>
      ) : (
        <Reveal delay={60} kind="fadeUp" className="min-w-0">
          <Carousel
            items={previewProjects}
            columns={3}
            compact
            showCounter={false}
            renderHeader={renderHeader}
            className={previewProjects.length === 1 ? '[&>.carousel-track]:justify-center' : undefined}
            label={t.projects.title}
            getKey={(project) => project.id}
            renderItem={(project) => <div className="mx-auto h-full w-full max-w-[22rem]">{renderProject(project)}</div>}
          />
        </Reveal>
      )}
    </Section>
  )
}
