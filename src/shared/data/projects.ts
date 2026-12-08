import type { Project } from '../types/content'

export const projects: readonly Project[] = [
  {
    id: 'sam-market',
    title: 'مارکت تست',
    summary: 'فروشگاه آنلاین فارسی برای خرید روزمره، ساخته شده در تمرین هفتگی بوتکمپ فرانت اند.',
    problem: 'ساده کردن مرور دسته بندی ها و انتخاب محصولات روزمره در یک فروشگاه مواد غذایی.',
    solution:
      'فروشگاه با بخش معرفی، دسته بندی محصولات و پیشنهادهای خرید توسعه پیدا کرد. در هفته هفتم، نسخه قابل انتشار آماده شد.',
    learnings: [
      'توسعه تدریجی فروشگاه در تمرین های هفتگی',
      'آماده سازی خروجی فروشگاه برای انتشار',
      'توسعه فروشگاه با استفاده از React و TypeScript',
    ],
    tags: ['HTML', 'CSS', 'JS', 'React', 'TypeScript', 'Docker', 'vite', 'Git'],
    memberIds: ['sam-ghorbani', 'armin-panahi', 'amirhossein-feizi', 'arman-gholamali'],
    links: {
      repository: 'https://github.com/Sami-gh05/tdd-shop',
      live: 'https://sam-market.vercel.app/',
    },
  },
]
