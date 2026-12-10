import { composingProjectFiltersArticle } from './blog/composing-project-filters'
import { learningThroughFailingTestsArticle } from './blog/learning-through-failing-tests'
import { impossibleStatesArticle } from './blog/impossible-states'
import { typeSafeRouterArticle } from './blog/type-safe-router'
import { genericDataTableArticle } from './blog/generic-data-table'
import { readingLighthouseArticle } from './blog/reading-lighthouse'
import { refreshingArticleLinksArticle } from './blog/refreshing-article-links'
import { frontendBeyondFrameworksArticle } from './blog/frontend-beyond-frameworks'
import { authenticationBasicsArticle } from './blog/authentication-basics'
import { programmerGrowthArticle } from './blog/programmer-growth'
import relatedCover from '../../assets/articles/related.svg'
import type { Article } from '../types/content'
import { previewArticles } from './blog-preview'

export const articles: readonly Article[] = [
  composingProjectFiltersArticle,
  learningThroughFailingTestsArticle,
  impossibleStatesArticle,
  typeSafeRouterArticle,
  genericDataTableArticle,
  readingLighthouseArticle,
  refreshingArticleLinksArticle,
  programmerGrowthArticle,
  authenticationBasicsArticle,
  frontendBeyondFrameworksArticle,
  {
    slug: 'suggesting-related-articles',
    cover: relatedCover,
    authorId: 'amirhossein-feizi',
    title: 'پایین هر مقاله چه نوشته‌ای پیشنهاد بدهیم؟',
    summary:
      'در بلاگ PRISM4، لینک‌های مطالعهٔ بیشتر از روی برچسب و شناسهٔ نویسنده انتخاب می‌شوند. اگر هیچ نوشته‌ای موضوع مشترک نداشت چه می‌شود؟',
    english: {
      title: 'What should readers see after an article?',
      summary:
        'PRISM4 suggests another post using shared tags and author IDs. What happens when no topics overlap?',
      tags: ['React', 'Data modeling'],
      paragraphs: [
        'A reader has just reached the end of a post. Maintaining a hand-picked list under every article would mean editing older pages whenever a new one appears. Instead, the blog selects suggestions from the shared collection when the page is opened.',
        'First we exclude the current article by its slug. Editing a title should never make a post recommend itself. From the remaining posts, we keep those with a shared tag or the same author ID. The spelling of a display name does not affect that relationship.',
        'If nothing matches, we still offer other posts under Further reading. When only one article exists, we leave the section out entirely.',
        'We checked both cases by rendering the page with temporary records and inspecting the resulting links. Keeping selection separate from rendering lets us change the rule without rebuilding the reading view.',
      ],
      codeCaption: 'First, remove the current article from the candidates',
    },
    publishedAt: '2026-11-29',
    tags: ['React', 'مدل داده'],
    codeExample: {
      caption: 'اولین قدم در انتخاب پیشنهادها: حذف مقالهٔ فعلی از فهرست',
      code: 'const others = articles.filter(\n  (article) => article.slug !== current.slug,\n)',
    },
    paragraphs: [
      'فرض کنید خواننده همین حالا آخرین پاراگراف یک نوشته را تمام کرده است. می‌توانستیم زیر هر مقاله چند لینک ثابت بگذاریم. ولی آن وقت با انتشار یک نوشتهٔ تازه، ممکن بود لازم باشد چند صفحهٔ قدیمی را هم ویرایش کنیم. در بلاگ PRISM4 مقاله‌ها را در یک فهرست مشترک نگه می‌داریم و هنگام نمایش صفحه تصمیم می‌گیریم کدام عنوان‌ها به درد خواننده می‌خورند.',
      'قدم اول حذف خود مقاله است. برای این کار عنوان‌ها را مقایسه نمی‌کنیم؛ هر نوشته یک شناسهٔ کوتاه در آدرسش دارد که به آن slug می‌گوییم. تغییر عنوان برای خواناتر شدن نباید باعث شود یک مقاله خودش را پیشنهاد بدهد. از میان نوشته‌های باقی‌مانده، آن‌هایی را برمی‌داریم که دست‌کم یک برچسب مشترک دارند یا نویسنده‌شان یکی است. برای مقایسهٔ نویسنده از شناسهٔ عضو استفاده می‌کنیم تا املای نام نمایشی در نتیجه اثر نگذارد.',
      'دو حالت در یک بلاگ کوچک مهم است. اگر نوشتهٔ دیگری داریم ولی برچسب و نویسندهٔ آن متفاوت است، باز هم راهی برای ادامهٔ خواندن می‌گذاریم. به همین دلیل عنوان بخش «برای مطالعهٔ بیشتر» است. اگر تنها یک مقاله منتشر شده باشد، کل بخش پنهان می‌ماند تا خواننده با یک عنوان خالی روبه‌رو نشود.',
      'برای بررسی این تصمیم، صفحه با دادهٔ موقت رندر شد. یک بار فقط مقالهٔ فعلی وجود داشت و بار دیگر نوشته‌هایی با برچسب یا نویسندهٔ مشترک اضافه شدند. بررسی آدرس لینک‌ها نشان داد که خواننده به نوشتهٔ دیگر هدایت می‌شود. جدا بودن تابع انتخاب از صفحه کمک می‌کند بعداً معیار پیشنهاد را تغییر بدهیم و همان لینک‌ها را در رابط کاربری نگه داریم.',
    ],
  },
  ...(import.meta.env.DEV ? previewArticles : []),
]
