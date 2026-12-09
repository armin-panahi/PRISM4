import type { Project } from '../types/content'
import cardsCover from '../../assets/articles/cards.svg'
import routesCover from '../../assets/articles/routes.svg'
import filtersCover from '../../assets/articles/filters.svg'

// Temporary layout fixtures only. Member IDs are illustrative assignments, not real contributions.
const previewProjects: readonly Project[] = [
  {
    id: 'preview-dashboard',
    title: '[Mock] داشبورد تحلیل داده',
    summary: 'نمونه آزمایشی داشبورد تعاملی با نمودارها، فیلترهای زمانی و کارت های آماری.',
    problem: 'نمایش چند مجموعه داده در یک رابط کاربری خوانا.',
    solution: 'طراحی نمونه داشبورد با نمودارهای قابل فیلتر و نمای واکنشگرا.',
    learnings: ['مدیریت وضعیت فیلترها', 'نمایش داده های عددی'],
    tags: [
      'React',
      'TypeScript',
      'Chart.js',
      'CSS',
      'REST API',
      'Vitest',
      'Git',
      'Accessibility',
      'UI/UX',
    ],
    memberIds: ['sam-ghorbani', 'arman-gholamali'],
    links: {},
    image: {
      src: cardsCover,
      alt: 'تصویر تزئینی آزمایشی داشبورد',
    },
  },
  {
    id: 'preview-task-manager',
    title: '[Mock] Task Manager',
    summary: 'نمونه آزمایشی ابزار مدیریت کارها و دسته بندی وظایف با امکان تغییر وضعیت.',
    problem: 'سازماندهی وظایف در چند دسته.',
    solution: 'نمایش فهرست وظایف و وضعیت آنها در یک برد نمونه.',
    learnings: ['مدل سازی وظایف', 'مدیریت وضعیت'],
    tags: ['React', 'TypeScript', 'Redux', 'Tailwind CSS'],
    memberIds: ['armin-panahi'],
    links: {},
  },
  {
    id: 'preview-api-service',
    title: '[Mock] سرویس مدیریت API',
    summary: 'نمونه آزمایشی یک سرویس سمت سرور برای بررسی دسته های فناوری خارج از فرانت اند.',
    problem: 'تعریف یک قرارداد مشترک برای درخواست ها و پاسخ ها.',
    solution: 'نمایش یک مطالعه موردی نمونه برای طراحی API و اعتبارسنجی ورودی.',
    learnings: ['طراحی REST API', 'اعتبارسنجی داده'],
    tags: ['Node.js', 'Express', 'PostgreSQL', 'Docker', 'REST API', 'Git'],
    memberIds: ['amirhossein-feizi', 'sam-ghorbani'],
    links: {},
    image: {
      src: routesCover,
      alt: 'تصویر تزئینی آزمایشی سرویس API',
    },
  },
  {
    id: 'preview-design-system',
    title: '[Mock] Design System Playground',
    summary:
      'نمونه آزمایشی کتابخانه اجزای رابط کاربری برای نمایش سازگاری تم، تایپوگرافی و الگوهای طراحی.',
    problem: 'بررسی اجزای بصری در چیدمان های متفاوت.',
    solution: 'ساخت مجموعه نمونه از اجزا و حالت های تعاملی.',
    learnings: ['Design Tokens', 'دسترسی پذیری'],
    tags: ['CSS', 'Figma', 'Storybook', 'Accessibility', 'UI/UX'],
    memberIds: ['arman-gholamali'],
    links: {},
  },
  {
    id: 'preview-data-pipeline',
    title: '[Mock] خط پردازش داده',
    summary:
      'نمونه آزمایشی پردازش داده های جدولی برای بررسی فیلترهای حوزه تحلیل داده و برنامه نویسی سمت سرور.',
    problem: 'مرتب سازی و اعتبارسنجی رکوردهای ورودی.',
    solution: 'تعریف مراحل فرضی دریافت، پاکسازی و گزارش داده.',
    learnings: ['مدل سازی داده', 'تست ورودی های نامعتبر'],
    tags: ['Python', 'Pandas', 'SQL', 'Docker'],
    memberIds: ['sam-ghorbani'],
    links: {},
  },
  {
    id: 'preview-learning-platform',
    title: '[Mock] سامانه یادگیری با عنوان بلند برای بررسی شکست خطوط و چیدمان کارت ها',
    summary:
      'نمونه آزمایشی صفحه آموزش با توضیح طولانی تر از سایر کارت ها، برای بررسی محدود شدن متن خلاصه، فاصله بخش ها و هماهنگی ارتفاع کارت ها در اندازه های مختلف نمایشگر.',
    problem: 'بررسی نمایش متن طولانی و محتوای متنوع.',
    solution: 'استفاده از عنوان و خلاصه آزمایشی با طول متفاوت.',
    learnings: ['طراحی واکنشگرا', 'هماهنگی ارتفاع کارت ها'],
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'HTML',
      'CSS',
      'Node.js',
      'PostgreSQL',
      'Playwright',
      'Docker',
      'Git',
      'CI/CD',
      'UI/UX',
    ],
    memberIds: ['arman-gholamali', 'armin-panahi', 'amirhossein-feizi', 'sam-ghorbani'],
    links: {},
    image: {
      src: filtersCover,
      alt: 'تصویر تزئینی آزمایشی سامانه آموزش',
    },
  },
  {
    id: 'preview-cli-tool',
    title: '[Mock] CLI Toolkit',
    summary: 'نمونه آزمایشی ابزار خط فرمان.',
    problem: 'بررسی نمونه کارت با توضیح کوتاه و تگ محدود.',
    solution: 'تعریف ابزار فرضی خط فرمان.',
    learnings: ['پردازش آرگومان ها'],
    tags: ['Go', 'CLI'],
    memberIds: ['armin-panahi', 'amirhossein-feizi'],
    links: {},
  },
  {
    id: 'preview-mobile-app',
    title: '[Mock] اپلیکیشن برنامه ریزی روزانه',
    summary: 'نمونه آزمایشی رابط موبایل برای مرور برنامه روزانه و ثبت یادداشت.',
    problem: 'نمایش برنامه روزانه در صفحه کوچک.',
    solution: 'طراحی نمونه رابط موبایل با فهرست و حالت های خالی.',
    learnings: ['چیدمان موبایل', 'طراحی تعامل'],
    tags: ['React Native', 'TypeScript', 'SQLite', 'UI/UX'],
    memberIds: ['arman-gholamali', 'amirhossein-feizi'],
    links: {},
  },
  {
    id: 'preview-search-engine',
    title: '[Mock] Search Lab',
    summary: 'نمونه آزمایشی جستجو و رتبه بندی نتایج با چند نوع داده.',
    problem: 'بررسی جستجو و ترکیب چند فیلتر.',
    solution: 'تعریف نمونه مجموعه داده و قواعد تطبیق.',
    learnings: ['جستجوی متن', 'ترکیب فیلترها'],
    tags: ['Python', 'FastAPI', 'Elasticsearch', 'Docker', 'REST API'],
    memberIds: ['sam-ghorbani', 'armin-panahi'],
    links: {},
  },
]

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
  // Exclude mock content from tests, production builds and generated resumes.
  ...(import.meta.env.DEV && import.meta.env.MODE === 'development' ? previewProjects : []),
]
