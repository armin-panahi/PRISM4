import amirhosseinFeiziThumbnail from '../../assets/team/thumbnails/amirhossein-feizi.webp'
import samQorbaniThumbnail from '../../assets/team/thumbnails/sam-ghorbani.webp'
import arminPanahiThumbnail from '../../assets/team/thumbnails/armin-panahi.webp'
import armanQolamaliThumbnail from '../../assets/team/thumbnails/arman-gholamali.webp'
import type { Member } from '../types/content'
import armanQolamaliPhoto from '../../assets/team/arman-gholamali.webp'
import arminPanahiPhoto from '../../assets/team/armin-panahi.webp'
import samQorbaniPhoto from '../../assets/team/sam-ghorbani.webp'
import amirhosseinFeiziPhoto from '../../assets/team/amirhossein-feizi.webp'
export const members: readonly Member[] = [
  {
    id: 'arman-gholamali',
    slug: 'arman-gholamali',
    resumePdf: 'resumes/arman-gholamali.pdf',
    name: 'آرمان غلامعلی',
    projectRole: 'صفحه اصلی و طراحی رابط کاربری',
    avatar: {
      src: armanQolamaliPhoto,
      thumbnail: armanQolamaliThumbnail,
      alt: 'تصویر آرمان غلامعلی',
    },
    role: 'توسعه دهنده فرانت اند | متخصص React.js',
    bio: 'توسعه دهنده فرانت اند با تمرکز بر ساخت رابط های کاربری مدرن، واکنش گرا و کاربرپسند. علاقه مند به توسعه محصولات وب با React.js، بهبود تجربه کاربری و پیاده سازی معماری های قابل نگهداری.',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'React.js',
      'React Router',
      'Tailwind CSS',
      'Next.js',
      'Bootstrap',
      'Git',
      'GitHub',
      'Vercel',
    ],
    experience: [
      {
        title: 'توسعه دهنده فرانت اند',
        organization: 'Freelance',
        startDate: 'آبان ۱۴۰۵',
        description: 'درحال فعالیت تخصصی در حوزه فرانت اند.',
      },
    ],
    education: [
      {
        title: 'کارشناسی مهندسی کامپیوتر',
        organization: 'دانشگاه آزاد اسلامی',
        startDate: 'مرداد ۱۴۰۵',
        description:
          'در حال تحصیل. محل تحصیل: دانشکده مهارت و کارآفرینی پاسداران شریعتی، واحد یادگار امام خمینی.',
      },
      {
        title: 'کاردانی شبکه های کامپیوتری و مخابرات',
        organization: 'دانشگاه آزاد اسلامی',
        startDate: '۱۴۰۰',
        endDate: 'آذر ۱۴۰۴',
      },
    ],
    links: {
      email: 'armangholamly@gmail.com',
      github: 'https://github.com/ArmanGhM',
      linkedin:
        'https://www.linkedin.com/in/%D8%A2%D8%B1%D9%85%D8%A7%D9%86-%D8%BA%D9%84%D8%A7%D9%85%D8%B9%D9%84%DB%8C-478769437/en/',
    },
  },
  {
    id: 'armin-panahi',
    slug: 'armin-panahi',
    resumePdf: 'resumes/armin-panahi.pdf',
    name: 'آرمین پناهی',
    projectRole: 'لیدر تیم، صفحه اعضا و رزومه',
    avatar: { src: arminPanahiPhoto, thumbnail: arminPanahiThumbnail, alt: 'تصویر آرمین پناهی' },
    role: 'مهندس نرم افزار | توسعه دهنده فرانت اند',
    bio: 'مهندس نرم افزار و توسعه دهنده وب با تمرکز بر توسعه برنامه های وب مدرن، مقیاس پذیر و بهینه. علاقه مند به معماری نرم افزار، کدنویسی تمیز، تجربه کاربری، توسعه متن باز و تولید محتوای آموزشی.',
    skills: [
      'JavaScript',
      'TypeScript',
      'React.js',
      'Next.js',
      'Vue.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'MySQL',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Docker',
      'Linux',
      'Git',
      'GitHub',
      'GitLab',
      'UI/UX',
      'SEO',
    ],
    experience: [
      {
        title: 'مدرس برنامه نویسی نرم افزار',
        organization: 'NUR',
        startDate: 'مهر ۱۴۰۴',
        description:
          'پاره وقت، حضوری، لاهیجان، گیلان. آموزش مفاهیم برنامه نویسی و مبانی توسعه وب، راهنمایی دانشجویان، هدایت تمرین های عملی و پروژه ها و کمک به حل مسئله و اشکال زدایی.',
      },
      {
        title: 'مهندس نرم افزار',
        organization: 'Crystal IT',
        startDate: 'مهر ۱۴۰۳',
        endDate: 'مهر ۱۴۰۴',
        description: 'تمام وقت، حضوری، استان گیلان.',
      },
      {
        title: 'مهندس نرم افزار',
        organization: 'Nikosystems',
        startDate: 'اردیبهشت ۱۴۰۲',
        endDate: 'اردیبهشت ۱۴۰۳',
        description: 'تمام وقت، حضوری، لاهیجان، گیلان. توسعه با Vue.js.',
      },
    ],
    education: [
      {
        title: 'کارشناسی مهندسی کامپیوتر',
        organization: 'دانشگاه آزاد اسلامی',
        startDate: 'آبان ۱۴۰۱',
        endDate: 'آبان ۱۴۰۵',
      },
    ],
    links: {
      email: 'arminpanahi.business@gmail.com',
      github: 'https://github.com/armin-panahi',
      linkedin: 'https://www.linkedin.com/in/arminpanahi',
    },
  },
  {
    id: 'sam-ghorbani',
    slug: 'sam-ghorbani',
    resumePdf: 'resumes/sam-ghorbani.pdf',
    name: 'سام قربانی',
    projectRole: 'پروژه ها، جستجو و تست',
    avatar: { src: samQorbaniPhoto, thumbnail: samQorbaniThumbnail, alt: 'تصویر سام قربانی' },
    role: 'مهندس نرم افزار | توسعه دهنده فول استک',
    bio: 'دانشجوی کارشناسی علوم کامپیوتر دانشگاه صنعتی امیرکبیر و توسعه دهنده نرم افزار در پارک علم و فناوری امیرکبیر. فعال در توسعه وب با تمرکز بر فرانت اند، دارای تجربه توسعه سمت سرور و علاقه مند به داده کاوی و یادگیری ماشین.',
    skills: [
      'JavaScript',
      'TypeScript',
      'React',
      'HTML5',
      'CSS3',
      'Git',
      'Python',
      'Django',
      'PostgreSQL',
      'Docker',
      'Web Security',
      'NumPy',
      'Pandas',
      'scikit-learn',
      'Machine Learning',
      'Data Science',
      'C++',
      'Java',
      'OOP',
      'Algorithms',
      'Agile',
      'Scrum',
    ],
    experience: [
      {
        title: 'توسعه دهنده فول استک',
        organization: 'پارک علم و فناوری امیرکبیر',
        startDate: 'اردیبهشت ۱۴۰۵',
        description:
          'پاره وقت، ترکیبی، تهران. توسعه و نگهداری سرویس های وب با Django و JavaScript خام؛ مشارکت در توسعه قابلیت ها، یکپارچه سازی سیستم، اشکال زدایی و نگهداری.',
      },
      {
        title: 'دستیار آموزشی درس داده کاوی',
        organization: 'دانشگاه صنعتی امیرکبیر',
        startDate: 'شهریور ۱۴۰۵',
        endDate: 'پایان ثبت نشده',
        description: 'استاد درس: دکتر یوسفی مهر.',
      },
      {
        title: 'دستیار آموزشی درس برنامه نویسی پیشرفته',
        organization: 'دانشگاه صنعتی امیرکبیر',
        startDate: 'مرداد ۱۴۰۴',
        endDate: 'تیر ۱۴۰۵',
        description: 'دو نیم سال متوالی؛ استاد: دکتر روح الله احمدیان.',
      },
      {
        title: 'دستیار آموزشی درس ساختمان داده و الگوریتم ها',
        organization: 'دانشگاه صنعتی امیرکبیر',
        startDate: 'تیر ۱۴۰۴',
        endDate: 'دی ۱۴۰۴',
        description: 'استاد: دکتر قربانعلی.',
      },
      {
        title: 'دستیار آموزشی درس برنامه نویسی پیشرفته',
        organization: 'دانشگاه صنعتی امیرکبیر',
        startDate: 'بهمن ۱۴۰۳',
        endDate: 'مرداد ۱۴۰۴',
        description: 'استاد: دکتر مهدی قاطعی؛ با نظارت دکتر بهنام یوسفی مهر.',
      },
    ],
    education: [
      {
        title: 'کارشناسی علوم کامپیوتر',
        organization: 'دانشگاه صنعتی امیرکبیر (پلی تکنیک تهران)',
        startDate: 'مهر ۱۴۰۲',
        description: 'در حال تحصیل. معدل: ۱۷٫۷.',
      },
    ],
    links: {
      email: 'Sam.ghorbani8490@gmail.com',
      github: 'https://github.com/Sami-gh05',
      linkedin: 'https://www.linkedin.com/in/sam-ghorbani',
    },
  },
  {
    id: 'amirhossein-feizi',
    slug: 'amirhossein-feizi',
    resumePdf: 'resumes/amirhossein-feizi.pdf',
    name: 'امیرحسین فیضی',
    projectRole: 'وبلاگ و استقرار پروژه',
    avatar: {
      src: amirhosseinFeiziPhoto,
      thumbnail: amirhosseinFeiziThumbnail,
      alt: 'تصویر امیرحسین فیضی',
    },
    role: 'مهندس نرم افزار | توسعه دهنده فرانت اند',
    bio: 'دانشجوی رشته کامپیوتر در دانشگاه تهران مرکز، ترم هفتم، و علاقه مند به توسعه فرانت اند. پس از شروع یک پروژه بازارگاه به صورت فول استک و متوقف کردن آن پیش از تکمیل، تمرکز خود را به فرانت اند تغییر دادم. یادگیری فرانت اند را از بوت کمپ آغاز کردم و تجربه پروژه ای من شامل پروژه سوپرمارکت و پروژه پایانی تیمی است.',
    skills: [
      'JavaScript',
      'TypeScript',
      'React.js',
      'Node.js',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Docker',
      'Linux',
      'Git',
      'GitHub',
      'GitLab',
      'UI/UX',
      'SEO',
    ],
    experience: [
      {
        title: 'پشتیبانی فناوری اطلاعات',
        organization: 'بیمارستان پاستورنو',
        description:
          'یک سال فعالیت در بخش فناوری اطلاعات؛ انجام امور پسیو شبکه و پشتیبانی هلپ دسک سیستم های کاربران.',
      },
    ],
    education: [
      {
        title: 'دانشجوی رشته کامپیوتر',
        organization: 'دانشگاه تهران مرکز',
        description: 'در حال تحصیل در ترم هفتم.',
      },
    ],
    links: {
      email: 'a.h.feizi802@gmail.com',
      github: 'https://github.com/A-H-FEIZI',
    },
  },
]
