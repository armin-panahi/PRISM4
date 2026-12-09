import type { Experience, Project } from '../types/content'

// Translate source values rather than array indexes so reordering history stays safe.
const historyText: Readonly<Record<string, string | undefined>> = {
  'توسعه دهنده فرانت اند': 'Front-end developer',
  'درحال فعالیت تخصصی در حوزه فرانت اند.': 'Currently specializing in front-end development.',
  'کارشناسی مهندسی کامپیوتر': 'Bachelor’s degree in Computer Engineering',
  'دانشگاه آزاد اسلامی': 'Islamic Azad University',
  'در حال تحصیل. محل تحصیل: دانشکده مهارت و کارآفرینی پاسداران شریعتی، واحد یادگار امام خمینی.':
    'Currently studying at the Pasdaran Shariati Faculty of Skills and Entrepreneurship, Yadegar-e Imam Khomeini Branch.',
  'کاردانی شبکه های کامپیوتری و مخابرات':
    'Associate degree in Computer Networks and Telecommunications',
  'مدرس برنامه نویسی نرم افزار': 'Software programming instructor',
  'پاره وقت، حضوری، لاهیجان، گیلان. آموزش مفاهیم برنامه نویسی و مبانی توسعه وب، راهنمایی دانشجویان، هدایت تمرین های عملی و پروژه ها و کمک به حل مسئله و اشکال زدایی.':
    'Part-time, on-site, Lahijan, Gilan. Teaching programming concepts and web development fundamentals, mentoring students, guiding practical exercises and projects, and helping with problem-solving and debugging.',
  'مهندس نرم افزار': 'Software engineer',
  'تمام وقت، حضوری، استان گیلان.': 'Full-time, on-site, Gilan Province.',
  'تمام وقت، حضوری، لاهیجان، گیلان. توسعه با Vue.js.':
    'Full-time, on-site, Lahijan, Gilan. Development with Vue.js.',
  'توسعه دهنده فول استک': 'Full-stack developer',
  'پارک علم و فناوری امیرکبیر': 'Amirkabir Science and Technology Park',
  'پاره وقت، ترکیبی، تهران. توسعه و نگهداری سرویس های وب با Django و JavaScript خام؛ مشارکت در توسعه قابلیت ها، یکپارچه سازی سیستم، اشکال زدایی و نگهداری.':
    'Part-time, hybrid, Tehran. Developing and maintaining web services with Django and vanilla JavaScript; contributing to feature development, system integration, debugging, and maintenance.',
  'دستیار آموزشی درس داده کاوی': 'Teaching assistant — Data Mining',
  'دانشگاه صنعتی امیرکبیر': 'Amirkabir University of Technology',
  'استاد درس: دکتر یوسفی مهر.': 'Course instructor: Dr. Yousefimehr.',
  'دستیار آموزشی درس برنامه نویسی پیشرفته': 'Teaching assistant — Advanced Programming',
  'دو نیم سال متوالی؛ استاد: دکتر روح الله احمدیان.':
    'Two consecutive semesters; instructor: Dr. Rouhollah Ahmadian.',
  'دستیار آموزشی درس ساختمان داده و الگوریتم ها':
    'Teaching assistant — Data Structures and Algorithms',
  'استاد: دکتر قربانعلی.': 'Instructor: Dr. Ghorbanali.',
  'استاد: دکتر مهدی قاطعی؛ با نظارت دکتر بهنام یوسفی مهر.':
    'Instructor: Dr. Mehdi Ghatei, under the supervision of Dr. Behnam Yousefimehr.',
  'کارشناسی علوم کامپیوتر': 'Bachelor’s degree in Computer Science',
  'دانشگاه صنعتی امیرکبیر (پلی تکنیک تهران)':
    'Amirkabir University of Technology (Tehran Polytechnic)',
  'در حال تحصیل. معدل: ۱۷٫۷.': 'Currently studying. GPA: 17.7.',
  'پشتیبانی فناوری اطلاعات': 'IT support',
  'بیمارستان پاستورنو': 'Pasteur No Hospital',
  'یک سال فعالیت در بخش فناوری اطلاعات؛ انجام امور پسیو شبکه و پشتیبانی هلپ دسک سیستم های کاربران.':
    'One year in the IT department, carrying out passive network infrastructure tasks and providing help desk support for user systems.',
  'دانشجوی رشته کامپیوتر': 'Computer science student',
  'دانشگاه تهران مرکز': 'Tehran Central University',
  'در حال تحصیل در ترم هفتم.': 'Currently in the seventh semester.',
}

// Each Solar Hijri month is approximated by the Gregorian month containing most of its days.
const gregorianMonths: Readonly<Record<string, { month: string; yearOffset: number } | undefined>> =
  {
    فروردین: { month: 'Apr', yearOffset: 621 },
    اردیبهشت: { month: 'May', yearOffset: 621 },
    خرداد: { month: 'Jun', yearOffset: 621 },
    تیر: { month: 'Jul', yearOffset: 621 },
    مرداد: { month: 'Aug', yearOffset: 621 },
    شهریور: { month: 'Sep', yearOffset: 621 },
    مهر: { month: 'Oct', yearOffset: 621 },
    آبان: { month: 'Nov', yearOffset: 621 },
    آذر: { month: 'Dec', yearOffset: 621 },
    دی: { month: 'Jan', yearOffset: 622 },
    بهمن: { month: 'Feb', yearOffset: 622 },
    اسفند: { month: 'Mar', yearOffset: 622 },
  }

// Resume dates are month/year estimates, not exact day-level conversions.
export function resumeDateText(value: string): string {
  const trimmed = value.trim()
  if (trimmed === 'پایان ثبت نشده') return 'End date not recorded'
  if (trimmed === 'تاکنون') return 'Present'
  const normalized = trimmed.replace(/[۰-۹٠-٩]/g, (digit) =>
    String(digit.charCodeAt(0) - (digit.charCodeAt(0) >= 0x06f0 ? 0x06f0 : 0x0660)),
  )
  const parts = normalized.split(/\s+/)
  const year = parts.at(-1)
  if (!year || !/^\d{4}$/.test(year)) return value
  const solarYear = Number(year)
  if (parts.length === 1) return String(solarYear + 621)
  const month = parts[0] && gregorianMonths[parts[0]]
  return parts.length === 2 && month ? `${month.month} ${solarYear + month.yearOffset}` : value
}

function translateHistory(value: string): string {
  return historyText[value] ?? value
}

export function resumeHistory(
  items: readonly Experience[],
  english: boolean,
): readonly Experience[] {
  if (!english) return items
  return items.map((item) => ({
    ...item,
    title: translateHistory(item.title),
    organization: translateHistory(item.organization),
    ...(item.description !== undefined ? { description: translateHistory(item.description) } : {}),
    ...(item.startDate !== undefined ? { startDate: resumeDateText(item.startDate) } : {}),
    ...(item.endDate !== undefined ? { endDate: resumeDateText(item.endDate) } : {}),
  }))
}

type ProjectPreview = Pick<Project, 'title' | 'summary'>

const projectPreviews: Readonly<Record<string, ProjectPreview | undefined>> = {
  'sam-market': {
    title: 'Sam Market',
    summary:
      'A Persian-language online store for everyday shopping, built during the front-end bootcamp’s weekly exercises.',
  },
}

export function resumeProjectText(project: Project, english: boolean) {
  const translated = english ? projectPreviews[project.id] : undefined
  return { text: translated ?? project, locale: translated ? 'en' : 'fa' } as const
}
