import samMarketCover from '../../assets/projects/sam-market.webp'
import prism4Cover from '../../assets/projects/prism4.webp'
import shahravaCover from '../../assets/projects/shahrava.webp'
import martoCover from '../../assets/projects/marto.webp'
import strategicShopCover from '../../assets/projects/strategic-shop.webp'
import sabzkaleCover from '../../assets/projects/sabzkale.webp'
import atlasWorkspaceCover from '../../assets/projects/atlas-workspace.webp'
import startupPortalCover from '../../assets/projects/startup-portal.webp'
import molecularPlanetCover from '../../assets/projects/molecular-planet.webp'
import neonAirHockeyCover from '../../assets/projects/neon-air-hockey.webp'
import beautyClinicCover from '../../assets/projects/beauty-clinic.webp'
import safirsazanCover from '../../assets/projects/safirsazan.webp'
import b2bAzadCover from '../../assets/projects/b2b-azad.webp'
import arminPortfolioCover from '../../assets/projects/armin-portfolio.webp'
import resumeTemplateCover from '../../assets/projects/resume-template.webp'
import novaCalculatorCover from '../../assets/projects/nova-calculator.webp'
import lifeFlowCover from '../../assets/projects/life-flow.webp'
import gleamGameCover from '../../assets/projects/gleam-game.webp'
import arisaShopCover from '../../assets/projects/arisa-shop.webp'
import samPortfolioCover from '../../assets/projects/sam-portfolio.webp'
import dataMiningCover from '../../assets/projects/data-mining.webp'
import computerSimulationCover from '../../assets/projects/computer-simulation.webp'
import urlShortenerCover from '../../assets/projects/url-shortener.webp'
import type { Project } from '../types/content'

// Canonical portfolio records curated from public member repositories and their source documentation.
// Preserve stable IDs; include demo URLs only when a public endpoint is available.
export const projects: readonly Project[] = [
  {
    id: 'sam-market',
    english: {
      title: 'Sam Market',
      summary: 'A Persian grocery storefront with product search, categories, and cart management.',
      problem: 'Browse a product catalog and select items in an RTL storefront.',
      solution: 'A React interface with cart state, catalog search and containerized deployment.',
      learnings: ['Cart state management', 'Catalog search', 'Frontend builds and deployment'],
    },
    title: 'سام مارکت',
    summary: 'فروشگاه فارسی مواد غذایی با جستجوی محصولات، دسته بندی و سبد خرید.',
    problem: 'مرور کاتالوگ و انتخاب کالاها در یک فروشگاه راست به چپ.',
    solution: 'رابط React با مدیریت سبد خرید، جستجوی کاتالوگ و انتشار کانتینری.',
    learnings: ['مدیریت وضعیت سبد خرید', 'جستجوی کاتالوگ', 'ساخت و انتشار فرانت اند'],
    tags: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'TypeScript',
      'Docker',
      'Vite',
      'Git',
      'Zustand',
      'TanStack Router',
      'Fuse.js',
    ],
    memberIds: ['sam-ghorbani'],
    image: { src: samMarketCover, alt: 'Sam Market grocery storefront screenshot' },
    links: {
      repository: 'https://github.com/Sami-gh05/tdd-shop',
      live: 'https://sam-market.vercel.app/',
    },
  },
  {
    id: 'prism4',
    english: {
      title: 'PRISM4',
      summary:
        'A collaborative four-member team portfolio with profiles, resumes, projects, and technical articles.',
      problem: 'Present team portfolios and responsibilities in a unified website.',
      solution:
        'Shared data architecture, reusable cards, routing, URL filters, PDF and static-page generation.',
      learnings: [
        'Team coordination',
        'Routing and shared data',
        'Integration and automated deployment',
      ],
    },
    title: 'PRISM4',
    summary: 'پورتفولیوی مشترک چهار عضو تیم با معرفی اعضا، رزومه، پروژه و مقالات فنی.',
    problem: 'ارائه نمونه کارها و مسئولیت های اعضا در یک وب سایت یکپارچه.',
    solution:
      'معماری داده مشترک، کارت های قابل استفاده مجدد، مسیریابی، فیلترهای URL و تولید PDF و صفحات ایستا.',
    learnings: ['هماهنگی تیمی', 'مسیریابی و داده مشترک', 'یکپارچه سازی و انتشار خودکار'],
    tags: [
      'React',
      'TypeScript',
      'Vite',
      'React Router',
      'CSS',
      'Vitest',
      'Playwright',
      'Docker',
      'GitHub Actions',
    ],
    memberIds: ['arman-gholamali', 'armin-panahi', 'sam-ghorbani', 'amirhossein-feizi'],
    image: { src: prism4Cover, alt: 'PRISM4 team portfolio home page screenshot' },
    links: {
      repository: 'https://github.com/armin-panahi/PRISM4',
    },
  },
  {
    id: 'shahrava',
    english: {
      title: 'Shahrava',
      summary:
        'A bilingual world-city explorer with interactive maps, weather information, and data visualizations.',
      problem: 'Combine geographical and weather information about cities.',
      solution: 'Leaflet and MapLibre maps, D3 charts and Persian and English interfaces.',
      learnings: ['Geographical visualization', 'Public APIs', 'Bilingual interfaces'],
    },
    title: 'شهرآوا | Shahrava',
    summary: 'کاوشگر دوزبانه شهرهای جهان با نقشه تعاملی، اطلاعات آب و هوا و مصورسازی داده.',
    problem: 'ترکیب اطلاعات جغرافیایی و وضعیت آب و هوای شهرها.',
    solution: 'نقشه های Leaflet و MapLibre، نمودارهای D3 و رابط فارسی و انگلیسی.',
    learnings: ['مصورسازی جغرافیایی', 'کار با APIهای عمومی', 'رابط دوزبانه'],
    tags: [
      'JavaScript',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'D3.js',
      'Leaflet',
      'MapLibre',
      'PWA',
    ],
    memberIds: ['arman-gholamali'],
    image: { src: shahravaCover, alt: 'Shahrava interactive city explorer screenshot' },
    links: {
      repository: 'https://github.com/ArmanGhM/shahrava-app',
      live: 'https://shahrava-app.vercel.app',
    },
  },
  {
    id: 'marto',
    english: {
      title: 'MARTO Supermarket',
      summary:
        'An RTL grocery storefront with an API-backed catalog, search, favorites, and a shopping cart.',
      problem: 'Browse products while preserving navigation and shopping state.',
      solution:
        'A React and TypeScript interface with Zustand, Fuse.js search, Docker and Vercel deployment.',
      learnings: ['State management', 'API integration', 'Deployment workflow'],
    },
    title: 'سوپرمارکت MARTO',
    summary: 'فروشگاه راست به چپ با کاتالوگ متصل به API، جستجو، علاقه مندی ها و سبد خرید.',
    problem: 'مرور محصولات با حفظ مسیرها و وضعیت خرید.',
    solution: 'رابط React و TypeScript با Zustand، جستجوی Fuse.js و انتشار Docker و Vercel.',
    learnings: ['مدیریت وضعیت', 'اتصال به API', 'فرایند انتشار'],
    tags: [
      'React',
      'TypeScript',
      'Vite',
      'Zustand',
      'Fuse.js',
      'TanStack Router',
      'Docker',
      'GitHub Actions',
    ],
    memberIds: ['amirhossein-feizi'],
    image: { src: martoCover, alt: 'MARTO grocery storefront screenshot' },
    links: {
      repository: 'https://github.com/A-H-FEIZI/dry-shop',
      live: 'https://dry-shop-sepia.vercel.app',
    },
  },
  {
    id: 'strategic-shop',
    english: {
      title: 'Armin Supermarket',
      summary:
        'A Persian grocery storefront with category browsing, product search, and cart management.',
      problem: 'Provide quick category access and quantity controls.',
      solution:
        'A React and TypeScript interface, API data validation, Zustand and containerized execution.',
      learnings: ['External data validation', 'Shopping state management', 'Docker execution'],
    },
    title: 'سوپرمارکت آرمین',
    summary: 'فروشگاه فارسی با دسته بندی، جستجوی محصولات و مدیریت سبد خرید.',
    problem: 'دسترسی سریع به دسته ها و کنترل تعداد کالاها.',
    solution: 'رابط React و TypeScript، اعتبارسنجی داده های API، Zustand و اجرای کانتینری.',
    learnings: ['اعتبارسنجی داده خارجی', 'مدیریت وضعیت خرید', 'اجرای Docker'],
    tags: ['React', 'TypeScript', 'Vite', 'Zustand', 'TanStack Router', 'Docker', 'REST API'],
    memberIds: ['armin-panahi'],
    image: { src: strategicShopCover, alt: 'Armin Supermarket product catalog screenshot' },
    links: {
      repository: 'https://github.com/armin-panahi/strategic-shop',
      live: 'https://strategic-shop.vercel.app/',
    },
  },
  {
    id: 'sabzkale',
    english: {
      title: 'Sabzkale',
      summary:
        'A Persian online grocery shop with layered architecture, categories, filters, and a cart.',
      problem: 'Refactor storefront code into a maintainable structure.',
      solution: 'An evolved React and TypeScript version with separate layers and type guards.',
      learnings: ['Layered architecture', 'Strict TypeScript', 'Error handling'],
    },
    title: 'سبزکاله',
    summary: 'فروشگاه آنلاین فارسی با معماری لایه ای، دسته بندی، فیلتر و سبد خرید.',
    problem: 'تبدیل کد فروشگاه به ساختاری قابل نگهداری.',
    solution: 'نسخه تکامل یافته با React و TypeScript، لایه های مجزا و Type Guard.',
    learnings: ['معماری لایه ای', 'TypeScript سخت گیرانه', 'مدیریت خطا'],
    tags: ['React', 'TypeScript', 'Vite', 'CSS', 'Fuse.js', 'Swiper', 'REST API'],
    memberIds: ['arman-gholamali'],
    image: { src: sabzkaleCover, alt: 'Sabzkale grocery storefront screenshot' },
    links: {
      repository: 'https://github.com/ArmanGhM/shop-deep-module',
      live: 'https://shop-deep-module.vercel.app',
    },
  },
  {
    id: 'atlas-workspace',
    english: {
      title: 'Atlas Workspace',
      summary:
        'A bilingual company portal prototype with public pages and administrative dashboards.',
      problem: 'Unify company services and administrative interfaces.',
      solution: 'React components for reports, users and tasks, with language and theme switching.',
      learnings: ['Bilingual interfaces', 'Administrative components', 'Data visualization'],
    },
    title: 'Atlas Workspace',
    summary: 'نمونه اولیه پرتال شرکتی دوزبانه با صفحات عمومی و داشبورد.',
    problem: 'یکپارچه کردن معرفی خدمات شرکت و رابط های مدیریتی.',
    solution: 'کامپوننت های React برای گزارش ها، کاربران و وظایف با تغییر زبان و تم.',
    learnings: ['رابط دوزبانه', 'کامپوننت های مدیریتی', 'مصورسازی داده'],
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Chart.js', 'Express'],
    memberIds: ['arman-gholamali'],
    image: { src: atlasWorkspaceCover, alt: 'Atlas Workspace bilingual company portal screenshot' },
    links: {
      repository: 'https://github.com/ArmanGhM/Bilingual-Company-Portal',
      live: 'https://test-app-md.vercel.app',
    },
  },
  {
    id: 'startup-portal',
    english: {
      title: 'Startup Digital',
      summary:
        'A digital-services website prototype with separate user and administrator dashboards.',
      problem: 'Separate public, sign-in and private routes.',
      solution: 'Lazy routing, protected routes and administrative React pages.',
      learnings: ['Routing', 'Public/private separation', 'Language and theme management'],
    },
    title: 'Startup Digital',
    summary: 'نمونه اولیه وب سایت خدمات دیجیتال با داشبورد کاربران و مدیران.',
    problem: 'تفکیک مسیرهای عمومی، ورود و بخش های اختصاصی.',
    solution: 'مسیریابی تنبل، مسیرهای محافظت شده و صفحات مدیریتی در React.',
    learnings: ['مسیریابی', 'تفکیک بخش عمومی و خصوصی', 'مدیریت زبان و تم'],
    tags: ['React', 'JavaScript', 'React Router', 'Tailwind CSS', 'i18next', 'Vite'],
    memberIds: ['arman-gholamali'],
    image: { src: startupPortalCover, alt: 'Startup Digital digital twin platform screenshot' },
    links: {
      repository: 'https://github.com/ArmanGhM/startMpv',
      live: 'https://startup-digtale.vercel.app',
    },
  },
  {
    id: 'kargah',
    english: {
      title: 'Kargah',
      summary: 'An educational marketplace prototype connecting craft masters with learners.',
      problem: 'Present craftspeople, search and view profiles in a two-sided system.',
      solution:
        'An HTML and JavaScript frontend connected to FastAPI, data models and administration pages.',
      learnings: ['API design', 'Category modeling', 'Frontend-server integration'],
    },
    title: 'کارگاه | Kargah',
    summary: 'نمونه آموزشی بازارگاه ارتباط استادان صنایع دستی و هنرجویان.',
    problem: 'معرفی استادان، جستجو و مشاهده پروفایل در سامانه دو طرفه.',
    solution: 'فرانت اند HTML و JavaScript متصل به FastAPI، مدل های داده و صفحات مدیریت.',
    learnings: ['طراحی API', 'مدل سازی دسته بندی', 'ارتباط رابط وب و سرور'],
    tags: ['Python', 'FastAPI', 'Pydantic', 'HTML', 'CSS', 'JavaScript'],
    memberIds: ['amirhossein-feizi'],
    links: {
      repository: 'https://github.com/A-H-FEIZI/kargah-project',
    },
  },
  {
    id: 'business-card',
    english: {
      title: 'Business Card',
      summary: 'An educational HTML and CSS exercise for a personal introduction card.',
      problem: 'Present personal information in a simple card.',
      solution: 'An HTML page with custom styles, an image and a local font, built with Vite.',
      learnings: ['CSS layout', 'Local fonts', 'Introduction page design'],
    },
    title: 'Business Card',
    summary: 'تمرین آموزشی ساخت کارت معرفی شخصی با HTML و CSS.',
    problem: 'ارائه اطلاعات معرفی در یک کارت ساده.',
    solution: 'صفحه HTML همراه استایل اختصاصی، تصویر و فونت محلی با Vite.',
    learnings: ['چیدمان CSS', 'فونت محلی', 'ساخت صفحه معرفی'],
    tags: ['HTML', 'CSS', 'Vite'],
    memberIds: ['amirhossein-feizi'],
    links: {
      repository: 'https://github.com/A-H-FEIZI/business-card',
    },
  },
  {
    id: 'nasbyar',
    english: {
      title: 'NasbYar',
      summary: 'An early-stage Persian Windows desktop package manager built around WinGet.',
      problem: 'Simplify finding, installing and updating software.',
      solution:
        'An Electron application with React and TypeScript and a defined WinGet integration, still under development and testing.',
      learnings: [
        'Desktop architecture',
        'Package manager interaction',
        'Operation state management',
      ],
    },
    title: 'نصب یار | NasbYar',
    summary: 'نسخه اولیه برنامه دسکتاپ فارسی مدیریت بسته های نرم افزاری ویندوز از طریق WinGet.',
    problem: 'ساده سازی پیدا کردن، نصب و به روزرسانی نرم افزارها.',
    solution:
      'برنامه Electron با رابط React و TypeScript و اتصال تعریف شده به WinGet؛ در حال توسعه و آزمون.',
    learnings: ['معماری دسکتاپ', 'تعامل با مدیر بسته', 'مدیریت وضعیت عملیات'],
    tags: ['Electron', 'React', 'TypeScript', 'Vite', 'WinGet'],
    memberIds: ['armin-panahi'],
    links: {
      repository: 'https://github.com/armin-panahi/NasbYar',
    },
  },
  {
    id: 'molecular-planet',
    english: {
      title: 'Molecular Planet',
      summary: 'A browser-based 3D molecular explorer controlled using hand gestures.',
      problem: 'Interact with a 3D environment without a mouse or keyboard.',
      solution:
        'Three.js molecular rendering and MediaPipe gesture detection for rotation and zoom.',
      learnings: ['3D rendering', 'Hand gesture processing', 'Interaction design'],
    },
    title: 'سیاره مولکولی',
    summary: 'کاوش سه بعدی مولکول ها با ژست دست در مرورگر.',
    problem: 'تعامل با محیط سه بعدی بدون ماوس و صفحه کلید.',
    solution: 'رندر مولکول ها با Three.js و تشخیص ژست با MediaPipe؛ کنترل چرخش و بزرگ نمایی.',
    learnings: ['رندر سه بعدی', 'پردازش ژست دست', 'طراحی تعامل'],
    tags: ['JavaScript', 'Three.js', 'MediaPipe', 'WebGL', 'HTML', 'CSS'],
    memberIds: ['armin-panahi'],
    image: { src: molecularPlanetCover, alt: 'Molecular Planet WebGL molecular visualization' },
    links: {
      repository: 'https://github.com/armin-panahi/Molecular-Planet',
      live: 'https://armin-panahi.github.io/Molecular-Planet/',
    },
  },
  {
    id: 'neon-air-hockey',
    english: {
      title: 'Neon Air Hockey',
      summary: 'A browser air hockey game with a computer opponent and local two-player mode.',
      problem: 'Implement movement and collision physics without a framework.',
      solution: 'Canvas 2D rendering, puck controls, computer opponent and visual feedback.',
      learnings: ['Game loop', 'Collision physics', 'Canvas rendering'],
    },
    title: 'Neon Air Hockey',
    summary: 'بازی مرورگری هاکی هوایی تک نفره مقابل CPU و دو نفره محلی.',
    problem: 'پیاده سازی بازی با فیزیک حرکت و برخورد بدون فریمورک.',
    solution: 'رندر Canvas 2D، کنترل دیسک، حریف رایانه ای و بازخورد تصویری.',
    learnings: ['حلقه اجرای بازی', 'فیزیک برخورد', 'رندر Canvas'],
    tags: ['JavaScript', 'HTML', 'CSS', 'Canvas'],
    memberIds: ['armin-panahi'],
    image: { src: neonAirHockeyCover, alt: 'Neon Air Hockey Canvas game menu screenshot' },
    links: {
      repository: 'https://github.com/armin-panahi/hockey-game',
      live: 'https://armin-panahi.github.io/hockey-game/',
    },
  },
  {
    id: 'beauty-clinic',
    english: {
      title: 'Dr. Ali Golpour Clinic Website',
      summary: 'A responsive Persian website introducing a beauty clinic and its services.',
      problem: 'Present the clinic identity and service information on different devices.',
      solution: 'Structured HTML, responsive CSS and JavaScript interactions.',
      learnings: ['Mobile-first design', 'RTL interfaces', 'Web content structure'],
    },
    title: 'وب سایت کلینیک دکتر علی گل پور',
    summary: 'وب سایت فارسی و واکنش گرا برای معرفی کلینیک زیبایی و خدمات آن.',
    problem: 'ارائه هویت بصری و اطلاعات خدمات کلینیک در دستگاه های مختلف.',
    solution: 'صفحه وب با HTML ساختارمند، CSS واکنش گرا و تعاملات JavaScript.',
    learnings: ['طراحی Mobile-first', 'رابط RTL', 'ساختار محتوای وب'],
    tags: ['HTML', 'CSS', 'JavaScript', 'RTL'],
    memberIds: ['armin-panahi'],
    image: { src: beautyClinicCover, alt: 'Beauty clinic website hero screenshot' },
    links: {
      repository: 'https://github.com/armin-panahi/dr-aligolpour.ir',
      live: 'https://armin-panahi.github.io/dr-aligolpour.ir/',
    },
  },
  {
    id: 'safirsazan',
    english: {
      title: 'Safirsazan Real Estate',
      summary: 'A multi-page website for real estate services and property listings.',
      problem: 'Display property listings with search and filtering.',
      solution: 'Independent HTML and CSS pages, listing data and JavaScript filter logic.',
      learnings: ['Multi-page websites', 'Listing data filtering', 'Responsive design'],
    },
    title: 'املاک سفیرسازان',
    summary: 'وب سایت چندصفحه ای معرفی خدمات مشاور املاک و مرور آگهی های ملکی.',
    problem: 'نمایش فایل های ملکی و فراهم کردن جستجو و فیلتر.',
    solution: 'صفحات مستقل با HTML و CSS، داده آگهی و منطق فیلتر در JavaScript.',
    learnings: ['وب سایت چندصفحه ای', 'فیلتر داده آگهی', 'طراحی واکنش گرا'],
    tags: ['HTML', 'CSS', 'JavaScript'],
    memberIds: ['armin-panahi'],
    image: { src: safirsazanCover, alt: 'Safirsazan real estate website screenshot' },
    links: {
      repository: 'https://github.com/armin-panahi/safirsazan.ir',
    },
  },
  {
    id: 'b2b-azad',
    english: {
      title: 'B2B Azad',
      summary: 'A front-end implementation for a platform connecting importers and distributors.',
      problem: 'Introduce services and business collaboration opportunities.',
      solution: 'A responsive interface with business, service and contact sections.',
      learnings: ['Business interfaces', 'Content structure', 'Responsive layout'],
    },
    title: 'B2B آزاد',
    summary: 'پیاده سازی فرانت اند پلتفرم ارتباط واردکنندگان و توزیع کنندگان.',
    problem: 'معرفی خدمات و فرصت های همکاری تجاری.',
    solution: 'رابط واکنش گرا با بخش های معرفی کسب و کار، خدمات و ارتباط.',
    learnings: ['رابط کسب و کار', 'ساختار محتوا', 'چیدمان واکنش گرا'],
    tags: ['HTML', 'CSS', 'JavaScript'],
    memberIds: ['armin-panahi'],
    image: { src: b2bAzadCover, alt: 'B2B Azad marketplace landing page screenshot' },
    links: {
      repository: 'https://github.com/armin-panahi/b2b-azad',
    },
  },
  {
    id: 'armin-portfolio',
    english: {
      title: 'Armin Panahi Portfolio',
      summary:
        'A personal website presenting experience, skills, projects, and contact information.',
      problem: 'Present a professional identity and provide access to work samples.',
      solution: 'A Persian and English website built with HTML, CSS and JavaScript.',
      learnings: ['Portfolio design', 'Professional content', 'RTL design'],
    },
    title: 'پورتفولیوی آرمین پناهی',
    summary: 'وب سایت شخصی معرفی سوابق، مهارت ها، پروژه ها و اطلاعات تماس.',
    problem: 'ارائه هویت حرفه ای و دسترسی ساده به نمونه کارها.',
    solution: 'وب سایت فارسی و انگلیسی با HTML، CSS و JavaScript.',
    learnings: ['طراحی پورتفولیو', 'محتوای حرفه ای', 'طراحی RTL'],
    tags: ['HTML', 'CSS', 'JavaScript'],
    memberIds: ['armin-panahi'],
    image: { src: arminPortfolioCover, alt: 'Armin Panahi portfolio content screenshot' },
    links: {
      repository: 'https://github.com/armin-panahi/arminpanahi.ir',
      live: 'https://arminpanahi.ir/',
    },
  },
  {
    id: 'resume-template',
    english: {
      title: 'Personal Resume Template',
      summary:
        'A configurable Persian resume and portfolio template driven by a centralized data file.',
      problem: 'Customize a resume without manually changing each HTML element.',
      solution: 'A Vite and Tailwind CSS template with sections generated from a shared data file.',
      learnings: ['Data-driven rendering', 'Reusable templates', 'RTL support'],
    },
    title: 'قالب رزومه شخصی',
    summary: 'قالب فارسی و قابل تنظیم رزومه و پورتفولیو با داده مرکزی.',
    problem: 'تنظیم رزومه بدون تغییر دستی تک تک عناصر HTML.',
    solution: 'قالب Vite و Tailwind CSS با تولید بخش ها از فایل داده مشترک.',
    learnings: ['رندر مبتنی بر داده', 'قالب قابل استفاده مجدد', 'پشتیبانی RTL'],
    tags: ['JavaScript', 'Vite', 'Tailwind CSS', 'HTML', 'CSS'],
    memberIds: ['armin-panahi'],
    image: { src: resumeTemplateCover, alt: 'Persian personal resume template screenshot' },
    links: {
      repository: 'https://github.com/armin-panahi/personal-resume-template',
      live: 'https://armin-panahi.github.io/personal-resume-template/',
    },
  },
  {
    id: 'nova-calculator',
    english: {
      title: 'NOVA Calculator',
      summary: 'A responsive web calculator with calculation history and unit conversion tools.',
      problem: 'Provide calculation and conversion tools in a lightweight interface.',
      solution: 'Separate calculation, conversion, history, local storage and theme modules.',
      learnings: ['Module separation', 'Local storage', 'PWA design'],
    },
    title: 'NOVA Calculator',
    summary: 'ماشین حساب وب واکنش گرا با تاریخچه محاسبات و ابزار تبدیل واحد.',
    problem: 'ارائه ابزار محاسبه و تبدیل در رابطی سبک.',
    solution: 'ماژول های مستقل محاسبه، تبدیل، تاریخچه، ذخیره سازی محلی و تغییر تم.',
    learnings: ['تفکیک ماژول ها', 'ذخیره سازی محلی', 'طراحی PWA'],
    tags: ['HTML', 'CSS', 'JavaScript', 'PWA'],
    memberIds: ['armin-panahi'],
    image: { src: novaCalculatorCover, alt: 'NOVA Calculator application screenshot' },
    links: {
      repository: 'https://github.com/armin-panahi/nova-calculator',
      live: 'https://armin-panahi.github.io/nova-calculator/',
    },
  },
  {
    id: 'life-flow',
    english: {
      title: 'LifeOS | Life Flow',
      summary: 'A dashboard for personal activity management and daily task tracking.',
      problem: 'Organize tasks and review activity status.',
      solution: 'JavaScript modules for tasks, dashboards, charts, storage and an event bus.',
      learnings: ['Modular architecture', 'Event management', 'Dashboard design'],
    },
    title: 'LifeOS | Life Flow',
    summary: 'داشبورد مدیریت فعالیت های شخصی و پیگیری وظایف روزمره.',
    problem: 'سازمان دهی وظایف و مشاهده وضعیت فعالیت ها.',
    solution: 'ماژول های وظایف، داشبورد، نمودار، ذخیره سازی و Event Bus.',
    learnings: ['معماری ماژولار', 'مدیریت رویداد', 'طراحی داشبورد'],
    tags: ['HTML', 'CSS', 'JavaScript'],
    memberIds: ['armin-panahi'],
    image: { src: lifeFlowCover, alt: 'LifeOS personal productivity dashboard screenshot' },
    links: {
      repository: 'https://github.com/armin-panahi/life-flow',
    },
  },
  {
    id: 'gleam-game',
    english: {
      title: 'GLEAM',
      summary: 'A browser-based jewel puzzle game with scoring and replay.',
      problem: 'Build a game that runs directly in the browser.',
      solution: 'Game logic, interactive controls and score feedback using web technologies.',
      learnings: ['Game state management', 'Interaction design', 'Browser game development'],
    },
    title: 'GLEAM',
    summary: 'بازی پازل مرورگری با عناصر جواهر، امتیاز و امکان شروع مجدد.',
    problem: 'ساخت تجربه بازی قابل اجرا در مرورگر.',
    solution: 'منطق بازی، رابط تعاملی و بازخورد امتیاز با فناوری های وب.',
    learnings: ['مدیریت وضعیت بازی', 'طراحی تعامل', 'ساخت بازی مرورگری'],
    tags: ['HTML', 'CSS', 'JavaScript'],
    memberIds: ['armin-panahi'],
    image: { src: gleamGameCover, alt: 'GLEAM jewel puzzle game menu screenshot' },
    links: {
      repository: 'https://github.com/armin-panahi/gleam-game',
      live: 'https://armin-panahi.github.io/gleam-game/',
    },
  },
  {
    id: 'arisa-shop',
    english: {
      title: 'Arisa Shop',
      summary: 'A storefront front-end exercise with an HTML page and JavaScript interactions.',
      problem: 'Build a web storefront interface.',
      solution: 'A storefront page and interface behavior using CSS and JavaScript.',
      learnings: ['Storefront layout', 'Web styling', 'Element interactions'],
    },
    title: 'فروشگاه آریسا',
    summary: 'نمونه فرانت اند فروشگاه آریسا با صفحه HTML و اسکریپت JavaScript.',
    problem: 'ساخت رابط نمایش فروشگاه در وب.',
    solution: 'صفحه فروشگاه و رفتارهای رابط با CSS و JavaScript.',
    learnings: ['چیدمان فروشگاه', 'استایل دهی وب', 'رفتار عناصر صفحه'],
    tags: ['HTML', 'CSS', 'JavaScript'],
    memberIds: ['armin-panahi'],
    image: {
      src: arisaShopCover,
      alt: 'Arisa Shop storefront design reference from the repository',
    },
    links: {
      repository: 'https://github.com/armin-panahi/arisa-shop',
    },
  },
  {
    id: 'sam-portfolio',
    english: {
      title: 'Sam Ghorbani Portfolio',
      summary:
        'A responsive personal website with experience, education, projects, and a downloadable resume.',
      problem: 'Present professional information and work samples.',
      solution: 'An HTML and CSS page with JavaScript interactions and project and resume links.',
      learnings: ['Portfolio design', 'Responsive layout', 'GitHub Pages deployment'],
    },
    title: 'پورتفولیوی سام قربانی',
    summary: 'وب سایت شخصی واکنش گرا با معرفی سوابق، تحصیلات، پروژه ها و دانلود رزومه.',
    problem: 'نمایش اطلاعات حرفه ای و نمونه کارها.',
    solution: 'صفحه HTML و CSS با JavaScript برای تعاملات و لینک های پروژه و رزومه.',
    learnings: ['طراحی پورتفولیو', 'چیدمان واکنش گرا', 'انتشار با GitHub Pages'],
    tags: ['HTML', 'CSS', 'JavaScript'],
    memberIds: ['sam-ghorbani'],
    image: { src: samPortfolioCover, alt: 'Sam Ghorbani portfolio home page screenshot' },
    links: {
      repository: 'https://github.com/Sami-gh05/personal-portfolio-website',
      live: 'https://sami-gh05.github.io/personal-portfolio-website/',
    },
  },
  {
    id: 'data-mining',
    english: {
      title: 'Data Mining Projects',
      summary:
        'Two university projects analyzing rental data and comparing classifiers for loan approval.',
      problem: 'Prepare raw data and evaluate machine-learning models on tabular data.',
      solution:
        'EDA notebooks, cleaning, visualization, comparison of six classifiers and cross-validated hyperparameter tuning.',
      learnings: ['Data preprocessing', 'Exploratory analysis', 'Model evaluation'],
    },
    title: 'پروژه های داده کاوی',
    summary: 'دو پروژه تحلیل اجاره مسکن و مقایسه مدل های طبقه بندی تایید وام.',
    problem: 'آماده سازی داده خام و ارزیابی مدل های یادگیری ماشین روی داده جدولی.',
    solution:
      'نوت بوک های EDA، پاک سازی، مصورسازی، مقایسه شش طبقه بند و تنظیم ابرپارامتر با اعتبارسنجی متقابل.',
    learnings: ['پیش پردازش داده', 'تحلیل اکتشافی', 'ارزیابی مدل'],
    tags: ['Python', 'Jupyter Notebook', 'Pandas', 'NumPy', 'scikit-learn', 'Data Mining'],
    memberIds: ['sam-ghorbani'],
    image: {
      src: dataMiningCover,
      alt: 'Actual correlation heatmap and ROC curves from the data mining notebooks',
    },
    links: {
      repository: 'https://github.com/Sami-gh05/Data-Mining-projects',
    },
  },
  {
    id: 'computer-simulation',
    english: {
      title: 'Computer Simulation Projects',
      summary:
        'Two university exercises in daily website traffic modeling and Monte Carlo probability estimation.',
      problem: 'Analyze time series and compare the convergence of sampling methods.',
      solution:
        'Multiple regression, time-series analysis, residual analysis, Monte Carlo and importance sampling comparisons.',
      learnings: ['Statistical modeling', 'Time-series analysis', 'Monte Carlo sampling'],
    },
    title: 'پروژه های شبیه سازی کامپیوتری',
    summary: 'دو تمرین دانشگاهی مدل سازی بازدید روزانه وب سایت و برآورد احتمال با مونت کارلو.',
    problem: 'تحلیل سری زمانی و مقایسه همگرایی روش های نمونه گیری.',
    solution:
      'رگرسیون چندمتغیره، تحلیل سری زمانی، بررسی باقیمانده ها و مقایسه Monte Carlo و Importance Sampling.',
    learnings: ['مدل سازی آماری', 'تحلیل سری زمانی', 'نمونه گیری مونت کارلو'],
    tags: ['Python', 'Jupyter Notebook', 'Pandas', 'NumPy', 'SciPy', 'statsmodels', 'Matplotlib'],
    memberIds: ['sam-ghorbani'],
    image: {
      src: computerSimulationCover,
      alt: 'Actual website traffic and sampling plots from the simulation notebooks',
    },
    links: {
      repository: 'https://github.com/Sami-gh05/Computer-Simulation-Projects',
    },
  },
  {
    id: 'milou-email',
    english: {
      title: 'Milou Email Service',
      summary:
        'A terminal email service supporting accounts, sending, reading, replying, and forwarding messages.',
      problem: 'Implement core email workflows in a command-line application.',
      solution:
        'A Java application using Hibernate and MySQL, with user and email models and CLI menus.',
      learnings: ['Relational modeling', 'ORM and persistence', 'CLI design'],
    },
    title: 'Milou Email Service',
    summary: 'سرویس ایمیل متنی با ثبت نام، ورود، ارسال، خواندن، پاسخ و ارسال مجدد پیام.',
    problem: 'پیاده سازی جریان های اصلی پیام رسانی ایمیل در خط فرمان.',
    solution: 'برنامه Java با Hibernate و MySQL، مدل کاربران و ایمیل ها و منوهای خط فرمان.',
    learnings: ['مدل سازی رابطه ای', 'ORM و ذخیره سازی', 'رابط CLI'],
    tags: ['Java', 'Hibernate', 'MySQL', 'CLI'],
    memberIds: ['sam-ghorbani'],
    links: {
      repository: 'https://github.com/Sami-gh05/Email-Service',
    },
  },
  {
    id: 'todolist',
    english: {
      title: 'ToDoList',
      summary:
        'A project and task management application with a command-line interface and a FastAPI REST API.',
      problem: 'Manage task status, deadlines and project data.',
      solution:
        'Domain-driven architecture, repository pattern, PostgreSQL and Alembic migrations with CLI and API interfaces.',
      learnings: ['Domain-driven design', 'Repository pattern', 'Migration management'],
    },
    title: 'ToDoList',
    summary: 'مدیریت پروژه و وظایف با رابط خط فرمان و REST API مبتنی بر FastAPI.',
    problem: 'مدیریت وضعیت وظایف، مهلت ها و ذخیره داده پروژه ها.',
    solution:
      'معماری دامنه محور، الگوی Repository، PostgreSQL و Migrationهای Alembic با رابط CLI و API.',
    learnings: ['Domain-driven design', 'Repository pattern', 'مدیریت Migration'],
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'Alembic', 'REST API', 'CLI'],
    memberIds: ['sam-ghorbani'],
    links: {
      repository: 'https://github.com/Sami-gh05/ToDoList',
    },
  },
  {
    id: 'url-shortener',
    english: {
      title: 'URL Shortener',
      summary:
        'A back-end service for creating short URLs and redirecting users to original addresses.',
      problem: 'Turn long URLs into manageable, shareable short links.',
      solution:
        'A REST API for unique codes, retrieval, deletion and redirection, with model, repository and migration layers.',
      learnings: ['REST API design', 'Layered architecture', 'Error handling'],
    },
    title: 'URL Shortener',
    summary: 'سرویس بک اند کوتاه کردن آدرس ها و هدایت کاربر به URL اصلی.',
    problem: 'تبدیل نشانی های بلند به لینک های کوتاه قابل اشتراک و مدیریت.',
    solution:
      'REST API برای ایجاد کد یکتا، بازیابی، حذف لینک و Redirect؛ لایه مدل، مخزن و Migration.',
    learnings: ['طراحی REST API', 'معماری لایه ای', 'مدیریت خطا'],
    tags: ['Python', 'FastAPI', 'Alembic', 'REST API'],
    memberIds: ['sam-ghorbani'],
    image: {
      src: urlShortenerCover,
      alt: 'Postman API request and response for the URL shortener',
    },
    links: {
      repository: 'https://github.com/Sami-gh05/URL-Shortener',
    },
  },
  {
    id: 'cinema-reservation',
    english: {
      title: 'Cinema Reservation System',
      summary: 'A ticket reservation system with cinemas, screenings, wallets, and tracking codes.',
      problem: 'Manage screening capacity and reservations without overselling.',
      solution:
        'Django and PostgreSQL with account and wallet models, transactions and database locks for reservations.',
      learnings: ['Reservation modeling', 'Transactions and concurrency', 'Django administration'],
    },
    title: 'سامانه رزرو سینما',
    summary: 'سامانه رزرو بلیت با نمایش سینما و فیلم، سانس ها، کیف پول و کد پیگیری.',
    problem: 'مدیریت ظرفیت سانس و رزرو بدون فروش بیش از ظرفیت.',
    solution: 'Django و PostgreSQL با مدل حساب و کیف پول، تراکنش و قفل پایگاه داده برای ثبت رزرو.',
    learnings: ['مدل سازی رزرو', 'تراکنش و همزمانی', 'پنل مدیریت Django'],
    tags: ['Python', 'Django', 'PostgreSQL', 'SQL', 'HTML'],
    memberIds: ['sam-ghorbani'],
    links: {
      repository: 'https://github.com/Sami-gh05/Cinema-Reservation-System',
    },
  },
  {
    id: 'skip-list',
    english: {
      title: 'Skip List',
      summary:
        'A C++ skip list implementation supporting search, insertion, deletion, and rank-based operations.',
      problem: 'Support operations on a sorted collection using a probabilistic structure.',
      solution:
        'Multi-level nodes, probabilistic height selection and span information for rank queries.',
      learnings: ['Probabilistic data structures', 'Rank-based operations', 'Complexity analysis'],
    },
    title: 'Skip List Data Structure Implementation',
    summary: 'پیاده سازی Skip List در C++ با جستجو، درج، حذف و عملیات مبتنی بر رتبه.',
    problem: 'پشتیبانی از عملیات روی مجموعه مرتب با ساختار احتمالاتی.',
    solution: 'گره های چندسطحی، تعیین ارتفاع احتمالاتی و نگهداری اطلاعات طول برای پرس وجوی رتبه.',
    learnings: ['ساختمان داده احتمالاتی', 'عملیات مبتنی بر رتبه', 'تحلیل پیچیدگی'],
    tags: ['C++', 'Data Structures', 'Algorithms'],
    memberIds: ['sam-ghorbani'],
    links: {
      repository: 'https://github.com/Sami-gh05/SkipList',
    },
  },
  {
    id: 'autocomplete',
    english: {
      title: 'Autocomplete',
      summary: 'A trie-based word suggestion system that ranks suggestions by frequency.',
      problem: 'Find relevant suggestions quickly from an input prefix.',
      solution:
        'A C++ trie supporting word insertion, updates, ranking and the five most relevant suggestions.',
      learnings: ['Trie data structure', 'Suggestion ranking', 'String processing'],
    },
    title: 'Autocomplete',
    summary: 'سامانه پیشنهاد واژه با Trie و رتبه بندی بر اساس فراوانی.',
    problem: 'یافتن سریع پیشنهادهای مرتبط با پیشوند ورودی.',
    solution: 'Trie در C++ با درج و به روزرسانی واژه، مرتب سازی و نمایش پنج پیشنهاد مرتبط.',
    learnings: ['ساختمان داده Trie', 'رتبه بندی پیشنهادها', 'پردازش رشته'],
    tags: ['C++', 'Data Structures', 'Algorithms'],
    memberIds: ['sam-ghorbani'],
    links: {
      repository: 'https://github.com/Sami-gh05/Autocomplete',
    },
  },
  {
    id: 'rss-reader',
    english: {
      title: 'RSS Reader',
      summary: 'A Java command-line reader for recent updates from multiple RSS feeds.',
      problem: 'Collect and browse recent updates from RSS sources.',
      solution:
        'Read URLs from a file, parse XML and display the five latest entries from each source.',
      learnings: ['XML parsing', 'File handling', 'CLI design'],
    },
    title: 'RSS Reader',
    summary: 'خواندن خبرهای جدید چند وب سایت در رابط خط فرمان Java.',
    problem: 'جمع آوری و مرور آخرین به روزرسانی های منابع RSS.',
    solution: 'خواندن URLها از فایل، پردازش XML و نمایش آخرین پنج مطلب هر منبع.',
    learnings: ['پردازش XML', 'کار با فایل', 'طراحی CLI'],
    tags: ['Java', 'Jsoup', 'XML', 'RSS', 'CLI'],
    memberIds: ['sam-ghorbani'],
    links: {
      repository: 'https://github.com/Sami-gh05/RSS-Reader',
    },
  },
]
