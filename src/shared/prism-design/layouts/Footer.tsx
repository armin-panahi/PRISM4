import { RouteLink } from '../../components/RouteLink'
import { articleText } from '../../data/article-text'
import { articles } from '../../data/articles'
import { Logo } from '../components/brand/Logo'
import { ArrowUpIcon, SocialIcon } from '../components/icons/index'
import { Container } from '../components/ui/Container'
import { IconButton } from '../components/ui/IconButton'
import { SectionBackdrop } from '../components/ui/SectionBackdrop'
import { formatYear } from '../i18n/index'
import { siteConfig } from '../data/site'
import { useI18n } from '../hooks/useI18n'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'

const NOW = new Date()
const latestArticles = [...articles].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)).slice(0, 4)

const footerCopy = {
  fa: {
    tagline: 'پورتفولیوی تیم چهارنفره PRISM4؛ فضایی برای معرفی اعضا، نمایش پروژه‌ها و به‌اشتراک‌گذاری دانش و تجربه‌های توسعه وب.',
    sections: 'دسترسی سریع',
    latestPosts: 'آخرین نوشته‌ها',
    noPosts: 'هنوز نوشته‌ای منتشر نشده است.',
    rights: (year: string) => `© ${year} PRISM4. تمامی حقوق محفوظ است.`,
    credit: 'طراحی و توسعه توسط اعضای تیم PRISM4.',
  },
  en: {
    tagline: 'The portfolio of PRISM4, a four-member team sharing our projects, introducing our members, and exchanging knowledge and experience in web development.',
    sections: 'Quick links',
    latestPosts: 'Latest posts',
    noPosts: 'No posts have been published yet.',
    rights: (year: string) => `© ${year} PRISM4. All rights reserved.`,
    credit: 'Designed and developed by the PRISM4 team.',
  },
}

export function Footer() {
  const { t, locale } = useI18n()
  const reducedMotion = usePrefersReducedMotion()
  const copy = locale === 'fa' ? footerCopy.fa : footerCopy.en

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  const sectionLinks = [
    { to: '/#about', label: t.nav.about },
    { to: '/#team', label: t.nav.team },
    { to: '/#projects', label: t.nav.projects },
    { to: '/#insights', label: t.nav.insights },
    { to: '/#contact', label: t.nav.join },
  ]

  const yearLabel = copy.rights(String(formatYear(NOW, locale)))

  return (
    <footer className="border-line bg-canvas-alt relative isolate overflow-x-clip border-t">
      <SectionBackdrop variant="footer" />

      <Container className="relative pt-8 pb-[calc(6.75rem+env(safe-area-inset-bottom))] md:pt-11 md:pb-12 lg:pt-12">
        <div className="grid gap-8 pb-8 max-md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] max-md:gap-x-4 md:grid-cols-12 md:gap-7 md:pb-11 lg:gap-10">
          <div className="min-w-0 max-md:col-span-2 md:col-span-4 lg:col-span-5">
            <Logo />
            <p className="text-fg-muted mt-4 max-w-sm text-sm leading-[1.88] sm:text-[0.9375rem]">{copy.tagline}</p>
            <p className="text-accent-text mt-2.5 text-xs font-medium">{t.hero.visualLabels.vision}</p>

            {siteConfig.socials.length > 0 ? (
              <ul className="mt-5 flex flex-wrap gap-2.5" aria-label={t.a11y.socialLinks}>
                {siteConfig.socials.map((social) => (
                  <li key={social.platform}>
                    <IconButton href={social.href} label={social.label} variant="outline">
                      <SocialIcon platform={social.platform} size={17} />
                    </IconButton>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <nav aria-labelledby="footer-quick-links" className="border-line/70 min-w-0 border-t pt-7 md:col-span-3 md:border-s md:border-t-0 md:ps-6 md:pt-0 lg:ps-8">
            <h3 id="footer-quick-links" className="text-fg text-sm font-semibold">
              {copy.sections}
            </h3>
            <ul className="mt-3 grid gap-0.5">
              {sectionLinks.map((link) => (
                <li key={link.to}>
                  <RouteLink to={link.to} className="text-fg-muted hover:text-accent-text inline-flex min-h-11 items-center text-sm transition-colors md:min-h-9">
                    {link.label}
                  </RouteLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-latest-posts" className="border-line/70 min-w-0 border-t pt-7 md:col-span-5 md:border-s md:border-t-0 md:ps-6 md:pt-0 lg:col-span-4 lg:ps-8">
            <h3 id="footer-latest-posts" className="text-fg text-sm font-semibold">
              {copy.latestPosts}
            </h3>
            {latestArticles.length > 0 ? (
              <ul className="mt-3 grid gap-0.5">
                {latestArticles.map((article) => (
                  <li key={article.slug} className="min-w-0">
                    <RouteLink
                      to={`/blog/${article.slug}`}
                      className="text-fg-muted hover:text-accent-text inline-flex min-h-11 max-w-full items-center text-sm transition-colors max-md:w-full md:min-h-9"
                    >
                      <span className="min-w-0 break-words max-md:line-clamp-2">{articleText(article, locale === 'en').title}</span>
                    </RouteLink>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-fg-muted mt-3 text-sm">{copy.noPosts}</p>
            )}
          </nav>
        </div>

        <div className="border-line text-fg-subtle flex flex-col-reverse items-stretch justify-between gap-4 border-t pt-6 text-xs sm:flex-row sm:items-center sm:text-sm">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center sm:justify-start sm:text-start">
            <p>{yearLabel}</p>
            <span aria-hidden="true">·</span>
            <p>{copy.credit}</p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group rounded-control border-line-strong bg-surface/65 text-fg hover:border-accent hover:text-accent-text inline-flex min-h-11 items-center justify-center gap-2 border px-4 py-2 text-xs font-semibold transition-colors active:scale-95 sm:justify-start md:min-h-10"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUpIcon size={15} className="transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </Container>
    </footer>
  )
}
