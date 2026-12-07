import { renderToStaticMarkup } from 'react-dom/server'
import { Routes, Route, StaticRouter } from 'react-router'
import { BlogShell } from '../src/shared/layouts/BlogShell'
import { BlogPage } from '../src/features/blog/pages/BlogPage'

import { ArticlePage } from '../src/features/blog/pages/ArticlePage'
import { articles } from '../src/shared/data/articles'

export { isSafeArticleSlug } from '../src/shared/data/validate-articles'

export const slugs = articles.map((article) => article.slug)

function listing(english: boolean, path: string) {
  return (
    <StaticRouter location={path}>
      <BlogShell initialEnglish={english}>
        <main id="main-content" tabIndex={-1}>
          <Routes>
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<ArticlePage />} />
          </Routes>
        </main>
      </BlogShell>
    </StaticRouter>
  )
}

export function documentHtml(css: string, path = '/blog') {
  // Render the second language separately so its metadata stays inside the template.
  const alternate = renderToStaticMarkup(listing(true, path))
  return (
    '<!doctype html>' +
    renderToStaticMarkup(
      <html lang="fa" dir="rtl">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>{articles.find((article) => path === '/blog/' + article.slug)?.title || 'وبلاگ | PRISM4'}</title>
          <link rel="icon" href="data:," />
          <link rel="preload" href="/fonts/vazirmatn/Vazirmatn-fa-en.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
          <style dangerouslySetInnerHTML={{ __html: css }} />
        </head>
        <body>
          <div id="root">{listing(false, path)}</div>
          <template id="other-language" dangerouslySetInnerHTML={{ __html: alternate }} />
          <script type="module" src="/blog-controls.js" />
        </body>
      </html>,
    )
  )
}
