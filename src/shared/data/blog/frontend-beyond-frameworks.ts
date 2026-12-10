import type { Article } from '../../types/content'
import cover from '../../../assets/articles/frontend-beyond-frameworks.svg'

export const frontendBeyondFrameworksArticle: Article = {
  cover,
  slug: 'frontend-development-beyond-javascript-and-react',
  authorId: 'armin-panahi',
  publishedAt: '2026-12-05',
  title: 'مهم ترین چیزی که از فرانت اند یاد گرفتم، ری اکت نبود',
  summary:
    'تجربه ساخت صفحات رزومه PRISM4 و اینکه چرا یک قالب مشترک، داده قابل نگهداری و توجه به رفتار کاربر برایم مهم تر از ظاهر صفحه بود.',
  tags: ['توسعه فرانت اند', 'React', 'TypeScript', 'تجربه کاربری'],
  paragraphs: [
    'یکی از بخش هایی که در پروژه PRISM4 بر عهده من بود، ساخت صفحات رزومه اعضای تیم بود. کار در نگاه اول ساده بود: نمایش عکس، مهارت ها، سوابق و دانلود رزومه. اما وقتی قرار است همین صفحه برای چهار نفر با اطلاعات متفاوت کار کند، دیگر فقط ظاهر صفحه اهمیت ندارد. باید طوری کد بنویسم که تغییر اطلاعات یک نفر، نیاز به تغییر ساختار کل صفحه نداشته باشد.',
  ],
  sections: [
    {
      id: 'maintainability',
      title: 'یک قالب برای چهار رزومه',
      paragraphs: [
        'به جای ساخت چهار صفحه جداگانه، از یک کامپوننت مشترک به نام MemberPage استفاده کردیم. مسیر team/:slug مشخص می کند اطلاعات کدام عضو باید از داده مشترک خوانده شود. پروژه ها و نوشته های هر نفر هم بر اساس شناسه او پیدا می شوند. این یعنی با اضافه شدن یک مقاله، لازم نیست دوباره صفحه رزومه نویسنده را به صورت دستی ویرایش کنم.',
      ],
    },
    {
      id: 'responsive-experience',
      title: 'چیزهایی که در ظاهر دیده نمی شوند',
      paragraphs: [
        'می خواستم بازدیدکننده بدون سردرگمی اطلاعات لازم را پیدا کند. به همین دلیل، نمایش درست در موبایل، لینک های ارتباطی، دانلود PDF و رفتار صفحه برای یک آدرس نامعتبر هم بخشی از کار بود. برای بخش هایی که هنوز پروژه یا مقاله ای ندارند، پیام مناسب نمایش دادیم تا صفحه ناقص نماند.',
      ],
    },
    {
      id: 'user-needs',
      title: 'نتیجه ای که برای من داشت',
      paragraphs: [
        'در بازبینی این بخش، باز کردن مستقیم لینک، رفرش صفحه، دانلود رزومه هر عضو و حرکت با کیبورد بررسی شدند. این تجربه به من نشان داد که دانستن React به تنهایی کافی نیست. باید بتوانم ساختاری انتخاب کنم که هم برای کاربر قابل استفاده باشد و هم هم تیمی هایم بتوانند آن را راحت تغییر دهند. حالا در کنار زیبایی صفحه، به رفتار آن در شرایط مختلف هم فکر می کنم.',
      ],
    },
  ],
  english: {
    title: 'The most important thing I learned about frontend was not React',
    summary:
      'Building the PRISM4 resume pages taught me why shared layouts, maintainable data and user experience matter beyond the visual design.',
    tags: ['Frontend development', 'React', 'TypeScript', 'User experience'],
    paragraphs: [
      'One of my responsibilities in PRISM4 was building the team member resume pages. At first, the task looked straightforward: display a photo, skills, work history and a download button. But when the same page has to work for four people with different information, the visual design is only part of the job. I needed a structure that would let us update one person’s information without rewriting the entire page.',
    ],
    sections: [
      {
        id: 'maintainability',
        title: 'One layout for four resumes',
        paragraphs: [
          'Instead of creating four separate pages, we used a shared component called MemberPage. The team/:slug route determines which member is looked up in the shared data. Projects and articles are selected using the member’s ID. As a result, when a new article is added, I do not have to edit the author’s resume page manually to show it.',
        ],
      },
      {
        id: 'responsive-experience',
        title: 'Details beyond the visual design',
        paragraphs: [
          'I wanted someone opening a resume link for the first time to find the information they needed without confusion. That made mobile layouts, contact links, PDF downloads and invalid addresses part of the job. Where a member has no published project or article yet, the page displays a meaningful empty state instead of leaving a blank section that could look broken.',
        ],
      },
      {
        id: 'user-needs',
        title: 'What I took away',
        paragraphs: [
          'During the review, we considered more than appearance: opening links directly, reloading pages, downloading each resume and navigating by keyboard. This experience showed me that knowing React is not enough on its own. I need to choose a structure that works for users and is easy for teammates to change. When evaluating a page now, I look beyond how polished it appears and consider how it behaves in different situations, especially when the data or the screen size changes.',
        ],
      },
    ],
  },
  sources: [
    {
      title: 'PRISM4 — Resume pages (PR #7)',
      url: 'https://github.com/armin-panahi/PRISM4/pull/7',
    },
    {
      title: 'PRISM4 — MemberPage',
      url: 'https://github.com/armin-panahi/PRISM4/blob/features/src/features/team/pages/MemberPage.tsx',
    },
  ],
}
