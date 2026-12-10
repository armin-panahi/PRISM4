import { pageUiFa } from './page-ui'
import { projectUiFa } from './project-ui'
import type { Dictionary } from './types'

export const fa: Dictionary = {
  pageUi: pageUiFa,
  projectUi: projectUiFa,
  meta: {
    title: 'PRISM4 | استودیوی محصولات دیجیتال',
    description:
      'PRISM4 یک پروژه تیمی چهار نفره برای طراحی و ساخت تجربه های وب مدرن، سریع و دسترس پذیر است.',
  },
  a11y: {
    skipToContent: 'پرش به محتوای اصلی',
    mainNav: 'منوی اصلی',
    mobileNav: 'ناوبری سریع موبایل',
    footerNav: 'پیوندهای پایین صفحه',
    menu: 'منو',
    openMenu: 'باز کردن منو',
    closeMenu: 'بستن منو',
    switchLanguage: 'تغییر زبان به انگلیسی',
    switchToLight: 'تغییر به تم روشن',
    switchToDark: 'تغییر به تم تاریک',
    socialLinks: 'شبکه های اجتماعی',
    focusAreas: 'حوزه های تمرکز',
    technologies: 'فناوری ها',
    storyVideo: 'ویدیوی داستان PRISM4',
    closeVideo: 'بستن ویدیو',
  },
  nav: {
    home: 'خانه',
    team: 'تیم',
    projects: 'پروژه ها',
    insights: 'مقالات',
    about: 'درباره ما',
    join: 'همکاری با ما',
  },
  carousel: {
    previous: 'مورد قبلی',
    next: 'مورد بعدی',
    goTo: 'رفتن به مورد {n}',
    status: '{current} از {total}',
    hint: 'برای جابه جایی بکشید یا از کلیدهای جهت نما استفاده کنید',
  },
  hero: {
    badge: 'به PRISM4 خوش آمدید',
    headlineLead: 'ما تیمی از',
    headlinePhrases: [
      {
        line1: 'ذهن های خلاق هستیم.',
        line2: 'برای ساخت آینده وب.',
      },
      {
        line1: 'نوآوران دیجیتال هستیم.',
        line2: 'در پی تجربه های ماندگار.',
      },
      {
        line1: 'معماران محصول هستیم.',
        line2: 'از ایده تا اجرای دقیق.',
      },
      {
        line1: 'توسعه دهندگان خلاق هستیم.',
        line2: 'با تمرکز بر سرعت و کیفیت.',
      },
      {
        line1: 'طراحان تجربه هستیم.',
        line2: 'ساده، روشن و دسترس پذیر.',
      },
      {
        line1: 'سازندگان پرشور هستیم.',
        line2: 'همراه با مهندسی مدرن.',
      },
    ],
    titleLead: 'ما تجربه های دیجیتال\u00A0می سازیم',
    titleConnector: 'که ',
    titleHighlight: 'رو به جلو حرکت\u00A0می کنند.',
    description:
      'چهار توسعه دهنده که با ترکیب طراحی، مهندسی و ایده های مشترک، یک تجربه وب واکنش گرا می سازند.',
    ctaPrimary: 'مشاهده پروژه ها',
    ctaSecondary: 'داستان ما را ببینید',
    ctaTalk: 'گفتگو کنیم',
    visualLabels: {
      studio: 'پروژه تیمی PRISM4',
      vision: 'چهار عضو. یک چشم انداز.',
      craft: 'از ساختار تا تجربه',
    },
    stats: {
      members: 'عضو تیم',
      projects: 'پروژه ها',
      articles: 'نوشته ها',
    },
    slider: {
      label: 'اعضای تیم PRISM4',
      stageHint: 'برای تغییر اسلاید از کلیدهای جهت نما استفاده کنید.',
      previous: 'اسلاید قبلی',
      next: 'اسلاید بعدی',
      pause: 'توقف پخش خودکار',
      play: 'شروع پخش خودکار',
      choose: 'انتخاب اسلاید',
      show: 'نمایش {name}، {role}',
      slideLabel: 'نمایش اسلاید {current} از {total}: {name}',
      announce: 'اسلاید {current} از {total}: {name}، {role}',
    },
  },
  about: {
    lines: ['چهار ذهن.', 'یک دیدگاه.', 'ساخته شده با هم.'],
    intro:
      'PRISM4 پروژه مشترک چهار توسعه دهنده است. صفحه اصلی بر پایه طرح اولیه فیگما شکل گرفته و با ادغام و بهبود تیمی تکمیل شده است.',
    principles: [
      {
        title: 'طراحی',
        description: 'از طرح اولیه فیگما تا هویت بصری یکپارچه و دوزبانه.',
      },
      {
        title: 'مهندسی',
        description: 'معماری مشترک، کامپوننت های قابل استفاده مجدد و منطق تست شده.',
      },
      {
        title: 'تجربه',
        description: 'رابط کاربری واکنش گرا و دسترس پذیر، حاصل بازبینی و همکاری.',
      },
    ],
  },
  team: {
    title: 'افراد پشت PRISM4',
    description: 'سهم های متفاوت، یک محصول مشترک.',
    viewAll: 'مشاهده همه اعضا',
    github: '{name} در گیت هاب',
    linkedin: '{name} در لینکدین',
    profile: 'مشاهده پروفایل {name}',
    detailNote:
      'نمای جزئیات عضو از داده مشترک تیم خوانده شده است؛ بخش کامل رزومه در پکیج B تکمیل می شود.',
  },
  projects: {
    title: 'پروژه های منتخب',
    description: 'نمایشی از پروژه های تاییدشده تیم پس از ثبت در داده مشترک.',
    viewAll: 'مشاهده همه پروژه ها',
    explore: 'مشاهده پروژه',
    emptyTitle: 'هنوز پروژه ای در داده مشترک ثبت نشده است',
    emptyDescription:
      'فهرست پروژه ها پس از تکمیل و ثبت داده های واقعی توسط مالک پکیج پروژه ها در این بخش نمایش داده می شود.',
  },
  insights: {
    title: 'آخرین مقالات',
    description:
      'دانش، تجربه ها و دیدگاه های فنی اعضای PRISM4 در زمینه برنامه نویسی، طراحی و توسعه نرم افزار.',
    viewAll: 'مشاهده همه مقالات',
    minRead: '{n} دقیقه مطالعه',
    read: 'ادامه مطلب',
    emptyTitle: 'هنوز مقاله ای منتشر نشده است',
    emptyDescription:
      'به زودی مقاله ها و تجربه های تخصصی اعضای تیم PRISM4 در این بخش منتشر خواهند شد.',
  },
  contact: {
    eyebrow: 'تماس با ما',
    titleLine1: 'بیایید با هم',
    titleLine2: 'چیزی فوق العاده بسازیم.',
    description:
      'ایده ای برای یک پروژه دارید یا به همکاری با تیم PRISM4 علاقه مندید؟ درباره ایده و زمینه همکاری مورد نظرتان برای ما بنویسید.',
    supportingNote: 'امکان ارسال آنلاین پیام هنوز فعال نیست.',
    scopeTitle: 'تیم PRISM4',
    scopeDescription: 'آشنایی با اعضای تیم',
    cta: 'باز کردن فرم تماس',
    form: {
      label: 'فرم تماس با PRISM4',
      demoTitle: 'وضعیت ارسال پیام',
      demoNote: 'ارسال آنلاین هنوز فعال نیست؛ اطلاعات وارد شده فقط در همین فرم بررسی می شوند.',
      name: 'نام',
      email: 'ایمیل',
      message: 'پیام',
      namePlaceholder: 'نام شما',
      emailPlaceholder: 'you@example.com',
      messagePlaceholder: 'درباره ایده یا زمینه همکاری مورد نظرتان بنویسید',
      submit: 'ارسال پیام',
      sending: 'در حال ارسال…',
      demoResult: 'اطلاعات شما معتبر است، اما هنوز امکان ارسال آنلاین فعال نیست و پیامی ارسال نشد.',
      sentResult: 'پیام شما با موفقیت ارسال شد.',
      error: 'ارسال پیام انجام نشد. دوباره تلاش کنید.',
      errors: {
        nameRequired: 'نام خود را وارد کنید.',
        emailRequired: 'نشانی ایمیل خود را وارد کنید.',
        emailInvalid: 'یک ایمیل معتبر وارد کنید، مثل name@example.com.',
        messageShort: 'دست کم ۱۰ نویسه بنویسید تا اعتبارسنجی پیام کامل شود.',
      },
    },
  },
  footer: {
    tagline:
      'پورتفولیوی تیم چهارنفره PRISM4؛ فضایی برای معرفی اعضا، نمایش پروژه‌ها و به‌اشتراک‌گذاری دانش و تجربه‌های توسعه وب.',
    sections: 'دسترسی سریع',
    latestPosts: 'آخرین نوشته‌ها',
    noPosts: 'هنوز نوشته‌ای منتشر نشده است.',
    rights: '© {year} PRISM4. تمامی حقوق محفوظ است.',
    credit: 'طراحی و توسعه توسط اعضای تیم PRISM4.',
    backToTop: 'بازگشت به بالا',
  },
  pages: {
    placeholder:
      'این صفحه در بخش «{section}» توسط مالک پکیج مربوطه تکمیل می شود و از همین چیدمان مشترک استفاده می کند.',
    notFoundTitle: 'صفحه پیدا نشد',
    notFoundDescription:
      'صفحه یا رکوردی که دنبالش هستید در داده مشترک وجود ندارد یا جابه جا شده است.',
    errorTitle: 'خطا در بارگذاری صفحه',
    errorDescription:
      'بارگذاری یکی از بخش ها با مشکل روبه رو شد. دوباره تلاش کنید یا صفحه را تازه سازی کنید.',
    sectionError: 'بارگذاری این بخش انجام نشد.',
    retry: 'تلاش دوباره',
    reload: 'بارگذاری مجدد صفحه',
    backHome: 'بازگشت به خانه',
  },
  content: {
    team: {
      'arman-gholamali': {
        role: 'طراحی اولیه هوم و رابط کاربری',
      },
      'armin-panahi': {
        role: 'لیدر تیم، اعضا و ادغام',
      },
      'sam-ghorbani': {
        role: 'پروژه ها، تست و بهبود رابط کاربری',
      },
      'amirhossein-feizi': {
        role: 'بلاگ و استقرار پروژه',
      },
    },
    slides: {
      'slide-arman': {
        caption: 'طراحی اولیه در فیگما و تعریف ساختار و تجربه صفحه اصلی.',
        focus: ['Figma', 'Home Concept', 'UI Design'],
      },
      'slide-armin': {
        caption: 'رهبری تیم، رزومه اعضا، مسیریابی و ادغام طراحی صفحه اصلی.',
        focus: ['Team Lead', 'Routing', 'Integration'],
      },
      'slide-sam': {
        caption: 'توسعه پروژه ها، فیلترهای URL، تست و بهبود هوم و رابط کاربری مشترک.',
        focus: ['Projects', 'Testing', 'UI Refinement'],
      },
      'slide-amirhossein': {
        caption: 'توسعه بلاگ، داکر، CI/CD و استقرار پروژه.',
        focus: ['Blog', 'Docker & CI', 'Deployment'],
      },
    },
  },
}
