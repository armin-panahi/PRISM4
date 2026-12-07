import { Fragment } from 'react';
import { useParams } from 'react-router-dom';
import { fmt } from '@/i18n';
import { Button } from '@/shared/components/ui/Button';
import { Section } from '@/shared/components/ui/Section';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';
import {
  findArticleById,
  findMemberById,
  findProjectById,
} from '@/shared/data/selectors';
import { useArticles, useProjects, useTeam } from '@/shared/hooks/useContent';
import { useI18n } from '@/shared/hooks/useI18n';
import type { NavId } from '@/shared/types';

export function PlaceholderPage({ section }: { section: NavId }) {
  const { t } = useI18n();
  const name = t.nav[section];
  return (
    <Section className="pt-16 sm:pt-24" size="content">
      <SectionHeader
        as="h1"
        title={name}
        description={fmt(t.pages.placeholder, { section: name })}
      />
      <Button to="/" variant="secondary" withArrow>
        {t.pages.backHome}
      </Button>
    </Section>
  );
}

export function EntityDetailScaffold({
  kind,
}: {
  kind: 'team' | 'projects' | 'insights';
}) {
  const { t } = useI18n();
  const params = useParams();
  const team = useTeam();
  const projects = useProjects();
  const articles = useArticles();

  if (kind === 'team') {
    const member = findMemberById(team, params.slug);
    if (!member) return <NotFoundPage />;
    return (
      <Section className="pt-16 sm:pt-24" size="content">
        <SectionHeader
          as="h1"
          eyebrow={member.role}
          title={member.name}
          description={member.bio}
        />
        {member.skills.length > 0 ? (
          <ul
            aria-label={t.a11y.focusAreas}
            className="text-fg-subtle mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium"
          >
            {member.skills.map((skill, idx) => (
              <Fragment key={skill}>
                {idx > 0 ? <li aria-hidden="true">·</li> : null}
                <li dir="ltr">{skill}</li>
              </Fragment>
            ))}
          </ul>
        ) : null}
        <p className="text-fg-muted mb-8 max-w-2xl text-sm">{t.team.detailNote}</p>
        <div className="flex flex-wrap gap-3">
          <Button to="/team" variant="secondary" withArrow>
            {t.team.viewAll}
          </Button>
          <Button to="/" variant="ghost" withArrow>
            {t.pages.backHome}
          </Button>
        </div>
      </Section>
    );
  }

  if (kind === 'projects') {
    const project = findProjectById(projects, params.id);
    if (!project) return <NotFoundPage />;
    return (
      <Section className="pt-16 sm:pt-24" size="content">
        <SectionHeader
          as="h1"
          eyebrow={t.nav.projects}
          title={project.title}
          description={project.summary}
        />
        <Button to="/projects" variant="secondary" withArrow>
          {t.projects.viewAll}
        </Button>
      </Section>
    );
  }

  const article = findArticleById(articles, params.slug);
  if (!article) return <NotFoundPage />;
  return (
    <Section className="pt-16 sm:pt-24" size="content">
      <SectionHeader
        as="h1"
        eyebrow={article.category}
        title={article.title}
        description={article.excerpt}
      />
      <Button to="/blog" variant="secondary" withArrow>
        {t.insights.viewAll}
      </Button>
    </Section>
  );
}

export function NotFoundPage() {
  const { t } = useI18n();
  return (
    <Section className="pt-16 sm:pt-24" size="content">
      <SectionHeader
        as="h1"
        title={t.pages.notFoundTitle}
        description={t.pages.notFoundDescription}
      />
      <Button to="/" withArrow>
        {t.pages.backHome}
      </Button>
    </Section>
  );
}

export function RouteErrorPage() {
  const { t } = useI18n();
  return (
    <Section className="pt-16 sm:pt-24" size="content">
      <SectionHeader
        as="h1"
        title={t.pages.errorTitle}
        description={t.pages.errorDescription}
      />
      <div className="flex flex-wrap gap-3">
        <Button onClick={() => window.location.reload()}>{t.pages.reload}</Button>
        <Button to="/" variant="secondary" withArrow>
          {t.pages.backHome}
        </Button>
      </div>
    </Section>
  );
}
