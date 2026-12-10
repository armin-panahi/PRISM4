import type { Article } from '../../types/content'
import cover from '../../../assets/articles/programmer-growth.svg'

export const programmerGrowthArticle: Article = {
  cover,
  slug: 'five-mistakes-that-slow-programmer-growth',
  authorId: 'armin-panahi',
  publishedAt: '2026-12-05',
  title: '۵ اشتباهی که کار تیمی در PRISM4 به من یاد داد از آن ها دوری کنم',
  summary:
    'پنج نکته از تجربه توسعه تیمی PRISM4؛ از مشخص کردن محدوده تغییرات تا حل کانفلیکت، بررسی تست ها و بازبینی کد.',
  tags: ['یادگیری برنامه نویسی', 'حل مسئله', 'مهندسی نرم افزار', 'Git'],
  paragraphs: [
    'قبل از PRISM4، بیشتر به نحوه پیاده سازی قابلیت ها فکر می کردم. در این پروژه، به عنوان یکی از توسعه دهندگان و مسئول هماهنگی تیم، متوجه شدم درست کار کردن کد فقط بخشی از ماجراست. تغییرات من قرار بود در کنار کار سه نفر دیگر قرار بگیرند. در این پروژه پنج نکته برایم پررنگ شد.',
  ],
  sections: [
    {
      id: 'problem-solving',
      title: '۱. شروع تغییر بدون مشخص کردن مسئله',
      paragraphs: [
        'در صفحات تیم و رزومه، هدف مشخص هر تغییر کمک می کرد بدانم چه چیزی باید اصلاح شود. اگر محدوده کار روشن نباشد، یک تغییر کوچک به راحتی به چند تغییر نامرتبط تبدیل می شود.',
      ],
    },
    {
      id: 'tutorial-dependency',
      title: '۲. جدا ساختن چیزی که از قبل وجود دارد',
      paragraphs: [
        'هنگام یکپارچه کردن صفحه خانه، کارت اعضا را با کامپوننت مشترک هماهنگ کردیم. برایم روشن شد قبل از ساخت یک کامپوننت تازه، بهتر است اول امکانات موجود پروژه را بررسی کنم.',
      ],
    },
    {
      id: 'git-habits',
      title: '۳. عقب ماندن از شاخه مشترک',
      paragraphs: [
        'وقتی شاخه رزومه از features عقب افتاد، همگام سازی و حل کانفلیکت لازم شد. اهمیت به روز نگه داشتن شاخه و بررسی تغییرات قبل از ادغام را بهتر فهمیدم.',
      ],
    },
    {
      id: 'fundamentals',
      title: '۴. اکتفا کردن به ظاهر درست صفحه',
      paragraphs: [
        'ممکن است صفحه در مرورگر من درست دیده شود، اما بررسی TypeScript، تست ها یا مرحله Build مشکل دیگری را نشان دهد. برای همین اجرای npm run check را جدی می گیرم.',
      ],
    },
    {
      id: 'comparison',
      title: '۵. بی توجهی به بازبینی هم تیمی ها',
      paragraphs: [
        'Pull Request برای من فقط راهی برای انتقال کد نیست. توضیح هدف تغییر و پاسخ به نظرهای هم تیمی ها کمک می کند ایرادهایی را ببینم که شاید خودم متوجه آن ها نشده باشم.',
      ],
    },
    {
      id: 'next-step',
      title: 'جمع بندی تجربه من',
      paragraphs: [
        'PRISM4 به من نشان داد که کیفیت کار تیمی فقط با تعداد قابلیت ها یا کامیت ها مشخص نمی شود. مهم است بتوانیم تغییراتمان را توضیح دهیم، آن ها را بررسی کنیم و بدون ایجاد مشکل برای بخش های دیگر، پروژه را جلو ببریم.',
      ],
    },
  ],
  english: {
    title: '5 mistakes PRISM4 taught me to avoid in team development',
    summary:
      'Five lessons from working on PRISM4, from defining the scope of changes to resolving conflicts, checking tests and reviewing code.',
    tags: ['Learning to code', 'Problem solving', 'Software engineering', 'Git'],
    paragraphs: [
      'Before PRISM4, I mostly focused on implementing features. As a developer and team lead on this project, I realized that working code is only one part of the job. My changes had to fit alongside the work of three other people. Five lessons stood out to me.',
    ],
    sections: [
      {
        id: 'problem-solving',
        title: '1. Starting without defining the problem',
        paragraphs: [
          'For the team and resume pages, a clear goal helped me identify what needed changing. Without a defined scope, a small fix can easily become a collection of unrelated changes that is harder for teammates to review.',
        ],
      },
      {
        id: 'tutorial-dependency',
        title: '2. Rebuilding something that already exists',
        paragraphs: [
          'During the Home integration, we aligned the member cards with the shared component. I learned to look through the existing components before creating another one. Reuse also makes it easier to keep different pages visually consistent.',
        ],
      },
      {
        id: 'git-habits',
        title: '3. Falling behind the shared branch',
        paragraphs: [
          'When the resume branch fell behind features, it needed synchronization and conflict resolution. I learned to keep branches up to date and review changes carefully before merging.',
        ],
      },
      {
        id: 'fundamentals',
        title: '4. Assuming a page is correct because it looks right',
        paragraphs: [
          'A page may look fine in my browser while TypeScript, automated tests or the production build reveal another issue. That is why I take npm run check seriously instead of relying on appearance alone.',
        ],
      },
      {
        id: 'comparison',
        title: '5. Treating teammate feedback as optional',
        paragraphs: [
          'A pull request is more than a way to move code between branches. Explaining the purpose of a change and responding to teammate feedback helps me notice problems that I might have missed on my own.',
        ],
      },
      {
        id: 'next-step',
        title: 'What I learned',
        paragraphs: [
          'PRISM4 showed me that the quality of teamwork is not measured only by features or commit counts. We need to explain our changes, verify them and move the project forward without breaking work that belongs to other parts of the team.',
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
      title: 'PRISM4 — Home integration (PR #18)',
      url: 'https://github.com/armin-panahi/PRISM4/pull/18',
    },
  ],
}
