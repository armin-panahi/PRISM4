import { ProjectCard } from '@/shared/components/cards/ProjectCard';
import { Carousel } from '@/shared/components/carousel/Carousel';
import { LayersIcon } from '@/shared/components/icons';
import { Button } from '@/shared/components/ui/Button';
import { Reveal } from '@/shared/components/ui/Reveal';
import { Section } from '@/shared/components/ui/Section';
import { SectionBackdrop } from '@/shared/components/ui/SectionBackdrop';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';
import { useProjects } from '@/shared/hooks/useContent';
import { useI18n } from '@/shared/hooks/useI18n';

export function ProjectsShowcase() {
  const { t } = useI18n();
  const projects = useProjects();
  const [lead, ...rest] = projects;

  return (
    <Section
      id="projects"
      labelledBy="projects-title"
      tone="alt"
      className="cv-auto isolate overflow-x-clip"
    >
      <SectionBackdrop variant="projects" />
      <Reveal kind="clipReveal" className="min-w-0">
        <SectionHeader
          id="projects-title"
          eyebrow={t.nav.projects}
          title={t.projects.title}
          description={t.projects.description}
          action={
            <Button to="/projects" variant="secondary" size="sm" withArrow>
              {t.projects.viewAll}
            </Button>
          }
        />
      </Reveal>

      {projects.length === 0 ? (
        <Reveal delay={60} kind="prismRise" className="min-w-0">
          <div className="prism-frame rounded-card min-w-0 p-px">
            <div className="bg-surface/94 relative grid items-center gap-6 overflow-hidden rounded-[calc(var(--radius-card)-1px)] p-5 sm:p-8 md:grid-cols-[1.25fr_0.75fr]">
              <span
                aria-hidden="true"
                className="border-accent/55 pointer-events-none absolute start-3.5 top-3.5 size-3 border-s border-t"
              />
              <span
                aria-hidden="true"
                className="border-accent/55 pointer-events-none absolute end-3.5 bottom-3.5 size-3 border-e border-b"
              />
              <div className="flex min-w-0 items-start gap-4">
                <span
                  aria-hidden="true"
                  className="border-line-strong bg-surface-raised text-accent-text grid size-11 shrink-0 place-items-center rounded-xl border shadow-[inset_0_1px_0_rgb(255_255_255/0.1)]"
                >
                  <LayersIcon size={20} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-heading text-fg font-semibold break-words">
                    {t.projects.emptyTitle}
                  </h3>
                  <p className="text-fg-muted mt-1.5 max-w-2xl text-sm leading-relaxed sm:text-[0.9375rem]">
                    {t.projects.emptyDescription}
                  </p>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="border-line/70 bg-canvas/45 relative hidden h-28 items-center justify-center overflow-hidden rounded-xl border md:flex"
              >
                <svg viewBox="0 0 240 100" fill="none" className="h-full w-48 opacity-80">
                  <path d="M120 12 192 88H48Z" className="stroke-accent/45" />
                  <path
                    d="M120 30 166 78H74Z"
                    className="stroke-indigo-400/35"
                    strokeDasharray="3 5"
                  />
                  <line x1="20" y1="50" x2="220" y2="50" className="stroke-line-strong" />
                  <circle cx="120" cy="50" r="3" fill="#ff7200" />
                </svg>
              </div>
            </div>
          </div>
        </Reveal>
      ) : (
        <div className="grid min-w-0 gap-7 sm:gap-8 lg:gap-10">
          {lead ? (
            <Reveal delay={60} kind="prismRise" className="min-w-0">
              <div className="prism-frame min-w-0 rounded-[calc(var(--radius-card)+1px)] p-px">
                <ProjectCard
                  project={lead}
                  index={0}
                  featured
                  className="border-0 shadow-none"
                />
              </div>
            </Reveal>
          ) : null}

          {rest.length > 0 ? (
            <Reveal delay={110} kind="fadeUp" className="min-w-0">
              <Carousel
                items={rest}
                columns={2}
                label={t.projects.title}
                getKey={(project) => project.id}
                renderItem={(project, i) => (
                  <ProjectCard project={project} index={i + 1} />
                )}
              />
            </Reveal>
          ) : null}
        </div>
      )}
    </Section>
  );
}
