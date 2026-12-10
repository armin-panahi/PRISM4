import type { Article } from '../../types/content'
import cover from '../../../assets/articles/testing-cycle.svg'

export const learningThroughFailingTestsArticle: Article = {
  cover,
  slug: 'learning-through-failing-tests',
  authorId: 'sam-ghorbani',
  publishedAt: '2026-12-10',
  title: 'چطور یک تست ناموفق به یادگیری بهتر کمک می کند؟',
  summary: 'رویکرد الهام گرفته از TDD و کمک هوش مصنوعی برای طراحی تست های معنادار.',
  tags: ['Testing', 'Vitest', 'TypeScript'],
  paragraphs: [
    'در صورت پروژه PRISM4، نوشتن پنج تست با Vitest برای دریافت امتیاز اضافه کافی بود. اما برای من سوال مهم تری مطرح شد: آیا تست می تواند به جای یک معیار عددی، ابزاری برای یادگیری و طراحی بهتر نرم افزار باشد؟ این سوال به ایده استفاده از رویکرد الهام گرفته از TDD منجر شد.',
    'چرخه توسعه تست محور سه مرحله دارد. ابتدا رفتار مورد انتظار را به شکل یک تست تعریف می کنیم و مطمئن می شویم که تست به دلیل درست شکست می خورد. سپس کوچک ترین تغییر لازم را انجام می دهیم تا تست موفق شود. در پایان، ساختار کد را بدون تغییر رفتار بازسازی می کنیم و دوباره تست ها را اجرا می کنیم. این چرخه به ما کمک می کند مسئله را قبل از انتخاب راه حل دقیق تر بفهمیم.',
    'در بخش هایی که شناخت کافی از مسئله نداریم، هوش مصنوعی می تواند سناریوهای مرزی پیشنهاد دهد، در نوشتن assertion کمک کند یا علت شکست یک تست را توضیح دهد. اما پیشنهاد هوش مصنوعی باید با نیاز واقعی پروژه مقایسه شود. تغییر دادن تست فقط برای موفق شدن کد اشتباه، ارزش این فرایند را از بین می برد.',
    'برای نمونه، در ترکیب جستجو و فیلتر اعضا می توان ابتدا انتظار داشت که نتیجه هر دو شرط را رعایت کند. پیاده سازی نادرست این تست را ناموفق می کند و دلیل شکست، محل اصلاح را مشخص می کند. این یک نمونه آموزشی از چرخه پیشنهادی است، نه ادعای ثبت تاریخی تمام مراحل توسعه پروژه.',
    'افزایش تعداد تست ها زمانی ارزشمند است که از رفتارهای مهم محافظت کند. تست های تکراری یا وابسته به جزئیات پیاده سازی هزینه نگهداری دارند. هدف من استفاده از تست برای درک مسئله، جلوگیری از بازگشت خطا و بازسازی مطمئن کد است، نه صرفا افزایش تعداد تست ها.',
  ],
  english: {
    title: 'What can a failing test teach us?',
    summary: 'A TDD-inspired approach to learning, AI-assisted test design and safer refactoring.',
    tags: ['Testing', 'Vitest', 'TypeScript'],
    paragraphs: [
      'The PRISM4 capstone brief requested five Vitest tests for bonus credit. That requirement raised a more interesting question for me: could testing become a learning tool rather than just a numerical target? My proposal was to borrow ideas from test-driven development whenever an expected behavior or implementation was unclear.',
      'The TDD cycle has three stages. First, describe the expected behavior with a test and confirm that it fails for the intended reason. Next, make the smallest meaningful implementation change that passes the test. Finally, refactor the code without changing its behavior and run the tests again. This cycle encourages us to understand a problem before committing to a particular solution.',
      'When a problem is unfamiliar, AI can suggest boundary cases, help draft assertions or explain why a test fails. However, its suggestions must be checked against the actual requirements. A passing test is not valuable if we simply change its expectation to accommodate incorrect code. The developer remains responsible for deciding what correctness means.',
      'For example, consider combining project search and member filtering. A test can specify that the result must satisfy both conditions. An incorrect composition fails that assertion and provides a concrete starting point for correction. This is an illustrative learning exercise, not evidence that every feature in PRISM4 was historically developed test-first.',
      'More tests are worthwhile only when they protect meaningful behavior. Duplicate assertions and tests tied to implementation details increase maintenance costs. My goal is to use tests to clarify requirements, prevent regressions and support safer refactoring, rather than maximize the number of passing tests.',
    ],
    codeCaption: 'Illustrative behavior-first test',
  },
  codeExample: {
    caption: 'نمونه آموزشی از تعریف رفتار مورد انتظار',
    code: "it('preserves both search and member constraints', () => {\n  const searched = searchProjects(projects, 'shop')\n  expect(filterProjectsByMember(searched, 'sam'))\n    .toEqual([onlineShop])\n})",
  },
}
