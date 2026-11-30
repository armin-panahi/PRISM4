import type { Article, Member } from '../types/content'

// Development fixtures. Replace these with reviewed content in the shared datasets.
const team = [
  { slug: 'arman-gholamali', name: 'آرمان غلامعلی', role: 'خانه و طراحی' },
  { slug: 'armin-panahi', name: 'آرمین پناهی', role: 'اعضا و رزومه' },
  { slug: 'sam-ghorbani', name: 'سام قربانی', role: 'پروژه‌ها و جست‌وجو' },
]

export const previewMembers: Member[] = team.map((member) => ({
  ...member,
  id: member.slug,
  bio: '',
  skills: [],
  experience: [],
  education: [],
  links: {},
}))

export const previewArticles: Article[] = [
  {
    slug: 'preview-home-cards',
    english: {
      title: 'Temporary sample — Cards on the home page',
      summary: 'How do headings and spacing help readers find a section?',
      paragraphs: [
        'Preview copy pending the team member’s own article.',
        'A two-line heading needs room on a phone. Compare the same card with short and long titles to see whether nearby links remain easy to select.',
      ],
      tags: ['Design', 'React'],
    },
    authorId: 'arman-gholamali',
    title: 'نمونهٔ موقت — کارت‌ها در صفحهٔ خانه',
    summary:
      'چطور عنوان و فاصلهٔ کارت‌ها به خواننده کمک می‌کنند بخش دلخواهش را پیدا کند؟',
    tags: ['طراحی', 'React'],
    publishedAt: '2026-11-30',
    paragraphs: [
      'این متن برای پیش‌نمایش جایگاه مقالهٔ آرمان است و با نوشتهٔ خودش جایگزین می‌شود.',
      'فرض کنید یک کارت در صفحهٔ خانه عنوانی دوخطی دارد. روی گوشی، فاصلهٔ مناسب بین عنوان و لینک بعدی کمک می‌کند خواننده اشتباهی وارد بخش دیگری نشود. برای بررسی چیدمان می‌توان همان کارت را با یک عنوان کوتاه و یک عنوان بلند دید.',
    ],
  },
  {
    slug: 'preview-member-routes',
    english: {
      title: 'Temporary sample — A route for each profile',
      summary: 'How does selecting a name lead to the right profile?',
      paragraphs: [
        'Preview copy pending the team member’s own article.',
        'The last part of the address identifies the member. Looking up that identifier lets someone open the profile directly from a shared link.',
      ],
      tags: ['Routing', 'Data modeling'],
    },
    authorId: 'armin-panahi',
    title: 'نمونهٔ موقت — یک مسیر برای رزومهٔ هر عضو',
    summary:
      'وقتی نام یک عضو را انتخاب می‌کنیم، آدرس صفحه چطور به رزومهٔ درست می‌رسد؟',
    tags: ['مسیریابی', 'مدل داده'],
    publishedAt: '2026-11-30',
    paragraphs: [
      'این متن برای پیش‌نمایش جایگاه مقالهٔ آرمین است و با نوشتهٔ خودش جایگزین می‌شود.',
      'در یک مسیر پویا، بخش آخر آدرس شناسهٔ عضو را مشخص می‌کند. صفحه با همان شناسه سراغ فهرست اعضا می‌رود. این روش اجازه می‌دهد لینک رزومه را مستقیم برای کسی بفرستیم و او هم با باز کردن همان آدرس به پروفایل درست برسد.',
    ],
  },
  {
    slug: 'preview-project-filters',
    english: {
      title: 'Temporary sample — Sharing a project search',
      summary: 'Why include active filters in the URL?',
      paragraphs: [
        'Preview copy pending the team member’s own article.',
        'A URL containing a tag lets a teammate open the same filtered list. Change the filter and use the browser Back button to check the previous selection.',
      ],
      tags: ['Search', 'React'],
    },
    authorId: 'sam-ghorbani',
    title: 'نمونهٔ موقت — اشتراک‌گذاری جست‌وجوی پروژه‌ها',
    summary:
      'چرا بهتر است لینک یک فهرست فیلترشده، انتخاب‌های کاربر را هم همراه خودش نگه دارد؟',
    tags: ['جست‌وجو', 'React'],
    publishedAt: '2026-11-30',
    paragraphs: [
      'این متن برای پیش‌نمایش جایگاه مقالهٔ سام است و با نوشتهٔ خودش جایگزین می‌شود.',
      'فرض کنید کاربری فقط پروژه‌های دارای یک برچسب را می‌خواهد. اگر برچسب در آدرس ثبت شود، هم‌تیمی او هم با باز کردن لینک همان فهرست را می‌بیند. برای بررسی رفتار، کافی است فیلتر را عوض کنیم و با دکمهٔ بازگشت مرورگر به انتخاب قبلی برگردیم.',
    ],
  },
]
