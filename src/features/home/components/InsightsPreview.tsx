import { ArticleCard } from '@/shared/components/cards/ArticleCard';
import { Carousel } from '@/shared/components/carousel/Carousel';
import { BookOpenIcon } from '@/shared/components/icons';
import { Button } from '@/shared/components/ui/Button';
import { Reveal } from '@/shared/components/ui/Reveal';
import { Section } from '@/shared/components/ui/Section';
import { SectionBackdrop } from '@/shared/components/ui/SectionBackdrop';
import { SectionHeader } from '@/shared/components/ui/SectionHeader';
import { useArticles } from '@/shared/hooks/useContent';
import { useI18n } from '@/shared/hooks/useI18n';

export function InsightsPreview() {
  const { t } = useI18n();
  const articles = useArticles();
  const [lead, ...dispatches] = articles;

  return (
    <Section
      id="insights"
      labelledBy="insights-title"
      className="cv-auto isolate overflow-x-clip"
    >
      <SectionBackdrop variant="insights" />
      <Reveal kind="clipReveal" className="min-w-0">
        <SectionHeader
          id="insights-title"
          caps
          eyebrow={t.nav.insights}
          title={t.insights.title}
          description={t.insights.description}
          action={
            <Button to="/blog" variant="secondary" size="sm" withArrow>
              {t.insights.viewAll}
            </Button>
          }
        />
      </Reveal>

      {articles.length === 0 ? (
        <Reveal delay={60} kind="prismRise" className="min-w-0">
          <div className="border-line-strong/80 bg-surface/65 relative grid items-center gap-5 overflow-hidden border-y py-6 sm:px-6 sm:py-8 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-7">
            <span
              aria-hidden="true"
              className="prism-seam pointer-events-none absolute inset-x-0 top-0 h-px opacity-75"
            />
            <span
              aria-hidden="true"
              className="outline-num hidden text-4xl leading-none font-semibold tabular-nums md:block lg:text-5xl"
            >
              00
            </span>

            <div className="flex min-w-0 items-start gap-4">
              <span
                aria-hidden="true"
                className="border-line-strong bg-surface-raised text-accent-text grid size-11 shrink-0 place-items-center rounded-full border shadow-[inset_0_1px_0_rgb(255_255_255/0.1)]"
              >
                <BookOpenIcon size={20} />
              </span>
              <div className="min-w-0">
                <h3 className="text-heading text-fg font-semibold break-words">
                  {t.insights.emptyTitle}
                </h3>
                <p className="text-fg-muted mt-1.5 max-w-2xl text-sm leading-relaxed sm:text-[0.9375rem]">
                  {t.insights.emptyDescription}
                </p>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="border-line hidden h-12 w-24 items-center justify-center border-s ps-6 md:flex"
            >
              <span className="h-px w-full bg-[linear-gradient(90deg,rgb(255_90_0/0.75),rgb(255_176_0/0.55),rgb(107_124_255/0.45))]" />
            </div>
          </div>
        </Reveal>
      ) : (
        <div className="grid min-w-0 gap-7 sm:gap-8 lg:gap-10">
          {lead ? (
            <Reveal delay={60} kind="prismRise" className="min-w-0">
              <div className="prism-frame min-w-0 rounded-[calc(var(--radius-card)+1px)] p-px">
                <ArticleCard
                  article={lead}
                  index={0}
                  featured
                  className="border-0 shadow-none"
                />
              </div>
            </Reveal>
          ) : null}

          {dispatches.length > 0 ? (
            <Reveal delay={110} kind="fadeUp" className="min-w-0">
              <Carousel
                items={dispatches}
                columns={3}
                label={t.insights.title}
                getKey={(article) => article.id}
                renderItem={(article, i) => (
                  <ArticleCard article={article} index={i + 1} framed={i % 2 === 1} />
                )}
              />
            </Reveal>
          ) : null}
        </div>
      )}
    </Section>
  );
}
