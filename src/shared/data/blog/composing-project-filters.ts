import type { Article } from '../../types/content'
import cover from '../../../assets/articles/filters.svg'

export const composingProjectFiltersArticle: Article = {
  cover,
  slug: 'composing-project-filters',
  authorId: 'sam-ghorbani',
  publishedAt: '2026-12-10',
  title: 'وقتی فیلتر اعضا نتیجه جستجو را خراب می کند',
  summary: 'تفاوت انتخاب داده از منبع اصلی و ترکیب فیلترها در PRISM4.',
  tags: ['React', 'TypeScript', 'Testing'],
  paragraphs: [
    'هنگام توسعه صفحه پروژه های PRISM4 با مسئله ای روبرو شدم که در نگاه اول ساده به نظر می رسید. برای نمایش پروژه های هر عضو، از قبل تابع projectsForMember را داشتیم. پس چرا باید تابع دیگری به نام filterProjectsByMember بنویسیم؟ هر دو تابع عضویت افراد در پروژه را بررسی می کنند، اما تفاوت اصلی در داده ورودی آنهاست.',
    'فرض کنیم سه پروژه داریم: فروشگاه آنلاین و داشبورد متعلق به یک عضو هستند و فروشگاه کتاب متعلق به عضو دیگری است. اگر کاربر ابتدا عبارت shop را جستجو کند و سپس عضو اول را انتخاب کند، فقط فروشگاه آنلاین باید باقی بماند. فراخوانی projectsForMember در این مرحله دوباره از کل مجموعه شروع می کند و ممکن است داشبورد را به نتیجه برگرداند. این رفتار با انتظار کاربر سازگار نیست.',
    'راه حل این است که هر مرحله خروجی مرحله قبلی را دریافت کند. ابتدا جستجو انجام می شود، سپس فیلتر عضو و بعد فیلتر برچسب ها اعمال می شوند. در مقابل، تابع انتخاب پروژه های عضو همچنان برای صفحه رزومه مناسب است، زیرا آنجا عمدا به تمام پروژه های یک شخص نیاز داریم. شباهت دو تابع به معنای یکسان بودن مسئولیت آنها نیست.',
    'برای بررسی این رفتار می توان مجموعه کوچکی از داده های فرضی ساخت و نتیجه ترکیب جستجو و فیلتر را با مقدار مورد انتظار مقایسه کرد. حالت جستجوی خالی، عضو ناشناخته و نبود نتیجه نیز ارزش بررسی دارند. توابع مستقل بدون نیاز به رندر رابط کاربری قابل آزمایش هستند.',
    'درس مهم برای من این بود که پیش از حذف کد ظاهرا تکراری، باید قرارداد ورودی و خروجی آن را بررسی کنم. ترکیب توابع کوچک با مسئولیت مشخص، هم خوانایی را بهتر می کند و هم احتمال خطا هنگام توسعه قابلیت های بعدی را کاهش می دهد.',
  ],
  english: {
    title: 'When a member filter accidentally undoes a search',
    summary:
      'Why selecting from a catalog is different from composing filters over search results.',
    tags: ['React', 'TypeScript', 'Testing'],
    paragraphs: [
      'While developing the Projects page in PRISM4, I encountered a small design question: why introduce filterProjectsByMember when we already have projectsForMember? Both functions check whether a person contributed to a project. The difference is not their membership condition, but the collection on which they operate.',
      'Imagine three projects: an online shop and a dashboard belonging to one member, and a book shop belonging to another. A visitor searches for shop, then selects the first member. Only the online shop should remain. Calling projectsForMember at this point starts from the complete catalog and may restore the dashboard, even though it does not match the search. The interface would silently discard a constraint.',
      "The solution is to pass the output of one operation into the next. Search narrows the initial collection, the member filter narrows those results, and tag filters apply to what remains. The catalog selector still makes sense on a member's resume, where the intention is to retrieve every related project. Similar predicates do not necessarily imply identical responsibilities.",
      'A useful regression test can construct a small collection and assert the exact result of combining both constraints. Empty queries, unknown members and combinations producing no results are also meaningful cases. Because the filtering functions are independent of rendering, these checks do not require mounting the interface.',
      'My main takeaway is to examine input and output contracts before eliminating apparent duplication. Small functions with clear responsibilities make composition predictable, simplify testing and reduce the risk of breaking existing behavior when another filter is introduced.',
    ],
    codeCaption: 'Compose search and member filtering',
  },
  codeExample: {
    caption: 'ترکیب جستجو و فیلتر عضو',
    code: 'const searched = searchProjects(projects, query)\nconst visible = filterProjectsByMember(searched, memberId)',
  },
}
