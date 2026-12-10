import type { ReactNode } from 'react'
import { ArticleCard } from '../../../shared/components/ArticleCard'
import { articles } from '../../../shared/data/articles'
import { members } from '../../../shared/data/members'
import { Carousel } from '../../../shared/prism-design/components/carousel/Carousel'
import { BookOpenIcon } from '../../../shared/prism-design/components/icons/index'
import { Button } from '../../../shared/prism-design/components/ui/Button'
import { Reveal } from '../../../shared/prism-design/components/ui/Reveal'
import { Section } from '../../../shared/prism-design/components/ui/Section'
import { SectionBackdrop } from '../../../shared/prism-design/components/ui/SectionBackdrop'
import { SectionHeader } from '../../../shared/prism-design/components/ui/SectionHeader'
import { useI18n } from '../../../shared/prism-design/hooks/useI18n'
import { HomeSectionTitle } from './HomeSectionTitle'

const previewArticles = [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 6)

export function InsightsPreview() {
  const { t } = useI18n()

  const renderHeader = (controls: ReactNode) => (
    <Reveal kind="clipReveal" className="min-w-0">
      <SectionHeader
        compact
        className="home-carousel-header"
        id="insights-title"
        caps
        eyebrow={t.nav.insights}
        title={<HomeSectionTitle title={t.insights.title} accent="second-word" />}
        action={
          <div className="home-carousel-actions">
            {controls}
            <Button to="/blog" variant="secondary" size="sm" withArrow>
              {t.insights.viewAll}
            </Button>
          </div>
        }
      />
    </Reveal>
  )

  return (
    <Section id="insights" labelledBy="insights-title" className="isolate overflow-x-clip">
      <SectionBackdrop variant="insights" />
      {previewArticles.length === 0 ? renderHeader(null) : null}

      {previewArticles.length === 0 ? (
        <Reveal delay={60} kind="prismRise" className="min-w-0">
          <div className="border-line-strong/80 bg-surface/65 relative grid items-center gap-5 overflow-hidden border-y py-6 sm:px-6 sm:py-8 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-7">
            <span aria-hidden="true" className="prism-seam pointer-events-none absolute inset-x-0 top-0 h-px opacity-75" />
            <span aria-hidden="true" className="outline-num hidden text-4xl leading-none font-semibold tabular-nums md:block lg:text-5xl">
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
                <h3 className="text-heading text-fg font-semibold break-words">{t.insights.emptyTitle}</h3>
                <p className="text-fg-muted mt-1.5 max-w-2xl text-sm leading-relaxed sm:text-[0.9375rem]">{t.insights.emptyDescription}</p>
              </div>
            </div>

            <div aria-hidden="true" className="border-line hidden h-12 w-24 items-center justify-center border-s ps-6 md:flex">
              <span className="h-px w-full bg-[linear-gradient(90deg,rgb(255_90_0/0.75),rgb(255_176_0/0.55),rgb(107_124_255/0.45))]" />
            </div>
          </div>
        </Reveal>
      ) : (
        <Reveal delay={60} kind="fadeUp" className="min-w-0">
          <Carousel
            items={previewArticles}
            columns={3}
            compact
            showCounter={false}
            renderHeader={renderHeader}
            label={t.insights.title}
            getKey={(article) => article.slug}
            renderItem={(article) => {
              const author = members.find((member) => member.id === article.authorId)
              if (!author) throw new Error('Missing article author: ' + article.authorId)
              return (
                <div className="h-full [&>article]:h-full">
                  <ArticleCard article={article} author={author} />
                </div>
              )
            }}
          />
        </Reveal>
      )}
    </Section>
  )
}
