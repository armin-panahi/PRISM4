import { URL } from 'node:url'

export const escapeHtml = (value) =>
  String(value ?? '').replace(
    /[&<>"']/g,
    (character) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character],
  )

const text = (value) => escapeHtml(value).replace(/[0-9]/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[digit])
const paragraph = (value) => (value ? `<p>${text(value)}</p>` : '')

function link(url, label) {
  if (!url) return ''
  const parsed = new URL(url)
  if (!['https:', 'http:', 'mailto:'].includes(parsed.protocol)) {
    throw new Error('Unsupported resume link protocol')
  }
  return `<a href="${escapeHtml(url)}"><bdi>${escapeHtml(label)}</bdi></a>`
}

function history(title, items) {
  if (!items.length) return ''
  return `<section><h2>${title}</h2>${items
    .map(
      (item) => `
    <div class="entry"><h3>${text(item.title)}</h3>
    <p class="muted">${text(item.organization)}${item.startDate ? ` | <bdi>${text(item.startDate)}</bdi> - <bdi>${text(item.endDate || 'تاکنون')}</bdi>` : ''}</p>
    ${paragraph(item.description)}</div>`,
    )
    .join('')}</section>`
}

/** Use shared production records, never copied biographies or preview fixtures. */
export function renderResume({ member, projects, articles, font, portrait, css }) {
  const memberProjects = projects.filter((project) => project.memberIds.includes(member.id))
  const memberArticles = articles.filter((article) => article.authorId === member.id)
  const date = new Intl.DateTimeFormat('fa-IR', { dateStyle: 'long', timeZone: 'UTC' })
  return `<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8">
  <title>رزومه ${escapeHtml(member.name)}</title><style>
  @font-face { font-family: Resume; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 100 900; }
  ${css}</style></head><body>
  <header>${portrait ? `<img src="${portrait}" alt="" width="80" height="80">` : ''}<div>
  <p class="muted">رزومه حرفه ای</p><h1>${text(member.name)}</h1>${paragraph(member.role)}
  ${member.projectRole ? `<p class="muted">${text(member.projectRole)}</p>` : ''}</div></header>
  <nav aria-label="راه های ارتباط">${[
    member.links.email && link(`mailto:${member.links.email}`, member.links.email),
    link(member.links.github, 'گیت هاب'),
    link(member.links.linkedin, 'لینکدین'),
  ]
    .filter(Boolean)
    .join(' ')}</nav>
  ${member.bio ? `<section><h2>درباره من</h2>${paragraph(member.bio)}</section>` : ''}
  ${history('تحصیلات', member.education)}${history('سوابق کاری', member.experience)}
  ${member.skills.length ? `<section><h2>مهارت ها و ابزارها</h2><ul class="skills">${member.skills.map((skill) => `<li><bdi>${text(skill)}</bdi></li>`).join('')}</ul></section>` : ''}
  <section><h2>پروژه های من</h2>${
    memberProjects.length
      ? memberProjects
          .map(
            (project) => `
    <div class="entry"><h3>${text(project.title)}</h3>${paragraph(project.summary)}
    ${project.tags.length ? `<p class="muted">${project.tags.map((tag) => `<bdi>${text(tag)}</bdi>`).join('، ')}</p>` : ''}
    <div class="links">${link(project.links.live, 'مشاهده پروژه')} ${link(project.links.repository, 'مخزن کد')}</div></div>`,
          )
          .join('')
      : '<p class="muted">هنوز پروژه ای برای این عضو ثبت نشده است.</p>'
  }</section>
  <section><h2>مقالات من</h2>${
    memberArticles.length
      ? memberArticles
          .map(
            (article) => `
    <div class="entry"><h3>${text(article.title)}</h3><p class="muted">${date.format(new Date(article.publishedAt))}</p>
    ${paragraph(article.summary)}${article.tags.length ? `<p class="muted">${article.tags.map((tag) => `<bdi>${text(tag)}</bdi>`).join('، ')}</p>` : ''}</div>`,
          )
          .join('')
      : '<p class="muted">هنوز مقاله ای برای این عضو منتشر نشده است.</p>'
  }</section>
  </body></html>`
}
