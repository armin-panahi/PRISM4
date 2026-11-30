import type { Member } from '../types/content'
import armanQolamaliPhoto from '../../assets/team/arman-gholamali.webp'
import arminPanahiPhoto from '../../assets/team/armin-panahi.webp'
import samQorbaniPhoto from '../../assets/team/sam-ghorbani.webp'
import amirhosseinFeiziPhoto from '../../assets/team/amirhossein-feizi.webp'
export const members: readonly Member[] = [
  {
    id: 'arman-gholamali',
    slug: 'arman-gholamali',
    name: 'آرمان غلامعلی',
    projectRole: 'صفحه اصلی و طراحی رابط کاربری',
    avatar: {src: armanQolamaliPhoto, alt: 'تصویر آرمان غلامعلی'},
    role: 'توسعه دهنده فرانت اند | متخصص React.js',
    bio: 'توسعه دهنده فرانت اند با تمرکز بر ساخت رابط های کاربری مدرن، واکنش گرا و کاربرپسند. علاقه مند به توسعه محصولات وب با React.js، بهبود تجربه کاربری و پیاده سازی معماری های قابل نگهداری.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'React Router', 'Tailwind CSS', 'Next.js', 'Bootstrap', 'Git', 'GitHub', 'Vercel'],
    experience: [],
    education: [],
    links: {
      email: 'armangholamly@gmail.com',
      github: 'https://github.com/ArmanGhM',
      linkedin: 'https://www.linkedin.com/in/%D8%A2%D8%B1%D9%85%D8%A7%D9%86-%D8%BA%D9%84%D8%A7%D9%85%D8%B9%D9%84%DB%8C-478769437/en/'}
  },
  {
    id: 'armin-panahi',
    slug: 'armin-panahi',
    name: 'آرمین پناهی',
    projectRole: 'لیدر تیم، صفحه اعضا و رزومه',
    avatar: {src: arminPanahiPhoto, alt: 'تصویر آرمین پناهی'},
    role: 'مهندس نرم افزار | توسعه دهنده فرانت اند',
    bio: 'مهندس نرم افزار و توسعه دهنده وب با تمرکز بر توسعه برنامه های وب مدرن، مقیاس پذیر و بهینه. علاقه مند به معماری نرم افزار، کدنویسی تمیز، تجربه کاربری، توسعه متن باز و تولید محتوای آموزشی.',
    skills: ['JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Vue.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'HTML5', 'CSS3', 'Tailwind CSS', 'Docker', 'Linux', 'Git', 'GitHub', 'GitLab', 'UI/UX', 'SEO'],
    experience: [],
    education: [],
    links: {
      email: 'arminpanahi.business@gmail.com',
      github: 'https://github.com/armin-panahi',
      linkedin: 'https://www.linkedin.com/in/arminpanahi',
    },
  },
  {
    id: 'sam-ghorbani',
    slug: 'sam-ghorbani',
    name: 'سام قربانی',
    projectRole: 'پروژه ها، جستجو و تست',
    avatar: {src: samQorbaniPhoto, alt: 'تصویر سام قربانی'},
    role: 'مهندس نرم افزار | توسعه دهنده فول استک',
    bio: 'دانشجوی کارشناسی علوم کامپیوتر دانشگاه صنعتی امیرکبیر و مهندس نرم افزار در پارک علم و فناوری امیرکبیر. فعال در توسعه وب، برنامه نویسی سمت سرور و سمت کاربر و علاقه مند به علوم کامپیوتر، داده کاوی و یادگیری ماشین.',
    skills: ['Python', 'Django', 'JavaScript', 'Vanilla JavaScript', 'C++', 'Java', 'NumPy', 'Pandas', 'Machine Learning', 'Data Structures', 'Algorithms', 'OOP', 'Git', 'Web Security', 'Agile', 'Scrum'],
    experience: [],
    education: [],
    links: {
      email: 'Sam.ghorbani8490@gmail.com',
      github: 'https://github.com/Sami-gh05',
      linkedin: 'https://www.linkedin.com/in/sam-qhorbani',
    },
  },
  {
    id: 'amirhossein-feizi',
    slug: 'amirhossein-feizi',
    name: 'امیرحسین فیضی',
    projectRole: 'وبلاگ و استقرار پروژه',
    avatar: {src: amirhosseinFeiziPhoto, alt: 'تصویر امیرحسین فیضی'},
    role: 'مهندس نرم افزار | توسعه دهنده فرانت اند',
    bio: 'علاقه مند به برنامه نویسی در حوزه فرانت اند و درحال یادگیری و ساخت مسیر حرفه ای در این حوزه.',
    skills: ['JavaScript', 'TypeScript', 'React.js', 'Node.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Docker', 'Linux', 'Git', 'GitHub', 'GitLab', 'UI/UX', 'SEO'],
    experience: [],
    education: [],
    links: {
      email: 'a.h.feizi802@gmail.com',
      github: 'https://github.com/A-H-FEIZI',
    },
  },
]
