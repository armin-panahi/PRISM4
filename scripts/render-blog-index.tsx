import { dictionaries } from '../src/shared/prism-design/i18n'
import { renderToStaticMarkup } from 'react-dom/server'
import { Routes, Route, StaticRouter } from 'react-router'
import { SiteLayout } from '../src/shared/layouts/SiteLayout'
import { BlogPage } from '../src/features/blog/pages/BlogPage'

import { ArticlePage } from '../src/features/blog/pages/ArticlePage'
import { articles } from '../src/shared/data/articles'
import { articleText } from '../src/shared/data/article-text'

export { isSafeArticleSlug } from '../src/shared/data/validate-articles'

import { members } from '../src/shared/data/members'
const base = import.meta.env.BASE_URL
export const expectedArticles = articles.map((a) => ({ slug: a.slug, title: a.title, author: members.find((m) => m.id === a.authorId)?.name, date: a.publishedAt, paragraph: a.paragraphs[0] }))
export const slugs = articles.map((article) => article.slug)

function listing(english: boolean, path: string) {
  return (
    <StaticRouter basename={base} location={base + path.slice(1)}>
      <Routes>
        <Route element={<SiteLayout initialLocale={english ? 'en' : 'fa'} />}>
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<ArticlePage />} />
        </Route>
      </Routes>
    </StaticRouter>
  )
}

export function documentHtml(stylesheet: string, path: string, clientEntry: string): string {
  const article = articles.find((item) => path === '/blog/' + item.slug)
  const title = article ? articleText(article, 'fa').title + ' | PRISM4' : dictionaries.fa.pageUi.blogTitle
  const description = article ? articleText(article, 'fa').summary : dictionaries.fa.pageUi.blogDescription

  return (
    '<!doctype html>' +
    renderToStaticMarkup(
      <html lang="fa" dir="rtl">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="description" content={description} />
          <title>{title}</title>
          <link rel="icon" href={base + 'favicon.ico'} sizes="any" />
          <link rel="icon" type="image/png" href={base + 'favicon-64.png'} sizes="64x64" />
          <link rel="preload" href={base + 'fonts/vazirmatn/Vazirmatn-fa-en.woff2'} as="font" type="font/woff2" crossOrigin="anonymous" />
          <link rel="stylesheet" href={base + stylesheet.slice(1)} />
        </head>
        <body>
          <div id="root">{listing(false, path)}</div>
          <script type="module" src={base + clientEntry.slice(1)} />
        </body>
      </html>,
    )
  )
}
