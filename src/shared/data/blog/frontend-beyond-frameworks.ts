import type { Article } from '../../types/content'
import cover from '../../../assets/articles/frontend-beyond-frameworks.svg'

export const frontendBeyondFrameworksArticle: Article = {
  cover,
  slug: 'frontend-development-beyond-javascript-and-react',
  authorId: 'armin-panahi',
  publishedAt: '2026-12-05',
  title: 'مهم ترین چیزی که از فرانت اند یاد گرفتم، جاوااسکریپت یا ری اکت نبود',
  summary:
    'فرانت اند فراتر از پیاده سازی یک طرح است؛ نگاهی به تجربه کاربر، کد قابل نگهداری، قرارداد API، عملکرد و دسترس پذیری در ساخت رابط های کاربردی.',
  tags: ['توسعه فرانت اند', 'تجربه کاربری', 'مهندسی نرم افزار', 'دسترس پذیری'],
  paragraphs: [
    'اوایل فکر می کردم وظیفه یک توسعه دهنده فرانت اند (Front-End Developer) این است که رابط کاربری (User Interface یا UI) را مطابق طرح پیاده سازی کند. اگر رنگ ها، فاصله ها و چیدمان درست بودند، تصور می کردم بخش اصلی کار تمام شده است.',
    'اما هرچه روی پروژه های بیشتری کار کردم، متوجه شدم بسیاری از تصمیم های دشوار فقط به قواعد جاوااسکریپت (JavaScript)، ری اکت (React) یا شیوه نوشتن CSS مربوط نیستند. مسئله این است که کاربر در شرایط واقعی چطور به هدفش می رسد و تیم چطور می تواند این تجربه را در طول زمان حفظ کند.',
    'این نگاه اهمیت ابزارها را کم نمی کند؛ به یادگیری آن ها جهت می دهد. برای من، پنج موضوع زیر نشان می دهند چرا کیفیت فرانت اند را نمی توان فقط از روی تصویر نهایی یک صفحه قضاوت کرد.',
  ],
  sections: [
    {
      id: 'responsive-experience',
      title: '۱. طراحی واکنش گرا (Responsive Design)؛ حفظ هدف، نه تکرار یک چیدمان',
      paragraphs: [
        'یک صفحه ممکن است روی لپ تاپ مرتب باشد، اما روی گوشی خواندن متن، لمس دکمه ها یا پیدا کردن مسیر بعدی دشوار شود. تجربه خوب در موبایل، تبلت و دسکتاپ لزوما به معنی ظاهر کاملا یکسان نیست؛ کاربر باید بتواند کار اصلی را در هر اندازه، با مسیر روشن و بدون مانع انجام دهد.',
        'مثلا اطلاعات پایین یک کارت شامل نام نویسنده، تاریخ و برچسب است. اگر همه را به اجبار در یک ردیف نگه داریم، ممکن است در عرض کم از کارت بیرون بزنند. انتخاب بهتر می تواند رفتن مرتب اطلاعات به ردیف بعد باشد. کوچک کردن بی اندازه متن یا پنهان کردن اطلاعات، همیشه حل مسئله نیست.',
        'تمرین عملی: صفحه را با عنوان طولانی، تعداد بیشتر آیتم ها و عرض های بین موبایل و دسکتاپ بررسی کنید. فقط دو تصویر ثابت را معیار قرار ندهید. هنگام تغییر اندازه بپرسید: آیا کار اصلی هنوز قابل انجام است و آیا محتوایی از دست رفته است؟',
      ],
    },
    {
      id: 'maintainability',
      title: '۲. کد قابل نگهداری (Maintainable Code)؛ نوشتن برای خواننده بعدی',
      paragraphs: [
        'کدی که امروز کار می کند، ممکن است چند ماه بعد نیاز به تغییر داشته باشد. خواننده بعدی آن شاید هم تیمی ما باشد یا خودمان که جزئیات تصمیم های قبلی را فراموش کرده ایم. نام گذاری روشن، مسئولیت مشخص هر بخش و داده هایی که بی دلیل تکرار نشده اند، فهم تغییر را آسان تر می کنند.',
        'مثلا وقتی چند کارت مقاله ساختار یکسان دارند، یک کامپوننت مشترک (Component) با داده های متفاوت کمک می کند اصلاح ظاهر یا رفتار در یک نقطه انجام شود. اما تبدیل هر چند خط کد به یک لایه جدید هم لزوما ارزش ندارد. مرز کامپوننت باید یک مسئولیت قابل توضیح را نشان دهد، نه فقط فایل را کوتاه تر کند.',
        'تمرین عملی: قبل از پایان یک قابلیت، تغییر کوچک بعدی را تصور کنید. اگر اضافه شدن یک فیلد نیازمند ویرایش چند نسخه مشابه است، شاید داده یا منطق را تکرار کرده باشید. در بازبینی کد (Code Review)، دلیل تصمیم های مهم و روش بررسی نتیجه را بنویسید.',
      ],
    },
    {
      id: 'api-contracts',
      title: '۳. قرارداد API؛ توافق روشن به جای حدس زدن',
      paragraphs: [
        'ارتباط با توسعه دهنده بک اند (Back-End Developer) فقط دریافت آدرس یک سرویس نیست. قرارداد رابط برنامه نویسی کاربردی (API Contract) باید روشن کند چه داده ای می فرستیم، چه پاسخی می گیریم و در حالت خطا چه اتفاقی می افتد. نام فیلدها، نوع داده، مقدارهای اختیاری و شیوه صفحه بندی بخشی از همین گفتگو هستند.',
        'فرض کنید سرویس، نویسنده مقاله را با یک شناسه برمی گرداند. آیا نام و تصویر در همان پاسخ هستند یا باید از منبع دیگری دریافت شوند؟ اگر تصویر وجود نداشت چه نمایشی داریم؟ اگر فهرست خالی بود یا پاسخ دیر رسید چه می کنیم؟ توافق روی این حالت ها از شرط های پراکنده و فرض های نادرست در رابط جلوگیری می کند.',
        'تمرین عملی: پیش از اتصال رابط، نمونه پاسخ موفق، پاسخ خالی و خطا را با هم تیمی خود مرور کنید. تایپ اسکریپت (TypeScript) به بررسی نوع ها در کد کمک می کند، اما تعریف یک نوع به تنهایی ثابت نمی کند پاسخ واقعی شبکه همان ساختار را دارد. داده ورودی باید در مرز دریافت بررسی و با نیاز رابط سازگار شود.',
      ],
    },
    {
      id: 'performance',
      title: '۴. عملکرد (Performance)؛ اندازه گیری در کنار ساخت قابلیت',
      paragraphs: [
        'یک قابلیت تازه ممکن است تصویر بزرگ تر، کد بیشتر یا پردازش اضافه وارد صفحه کند. کار کردن آن روی سیستم توسعه کافی نیست؛ باید ببینیم چه اثری بر زمان نمایش محتوا و پاسخ دادن به تعامل کاربر دارد. پیش از تغییر کد برای افزایش سرعت، مشخص کنیم کندی از کجا می آید.',
        'برای نمونه، عکس اصلی یک عضو ممکن است برای صفحه معرفی مناسب باشد، اما استفاده از همان فایل برای آواتار کوچک نویسنده، داده بیشتری از نیاز آن بخش منتقل کند. نسخه کوچک مناسب آواتار یک تصمیم ساده است که می توان اثرش را با اندازه فایل و درخواست های شبکه بررسی کرد.',
        'تمرین عملی: نسخه قابل انتشار (Production Build) را با شرایط مشخص بررسی کنید و نتیجه قبل و بعد تغییر را مقایسه کنید. امتیاز ابزارهایی مانند لایت هاوس (Lighthouse) یک نشانه آزمایشگاهی است، نه توصیف کامل تجربه همه کاربران. محیط تست، افزونه ها و وضعیت شبکه را هم در تفسیر نتیجه در نظر بگیرید.',
      ],
    },
    {
      id: 'accessibility',
      title: '۵. دسترس پذیری (Accessibility)؛ فراتر از زیبایی',
      paragraphs: [
        'رابط زیبا وقتی ارزش بیشتری دارد که افراد بیشتری بتوانند از آن استفاده کنند. بعضی کاربران با کیبورد حرکت می کنند، بعضی از صفحه خوان (Screen Reader) استفاده می کنند و بعضی متن را بزرگ می کنند. این شرایط باید بخشی از طراحی و پیاده سازی باشد، نه کاری که فقط در پایان پروژه به آن فکر کنیم.',
        'برای مثال، باز شدن منوی موبایل با کلیک تنها بخشی از رفتار آن است. کاربر کیبورد باید بتواند وارد لینک ها شود، محل فوکوس (Focus) را ببیند و منو را ببندد. عنوان قابل فهم دکمه، ارتباط برچسب با ورودی فرم و پیام خطایی که راه اصلاح را توضیح دهد هم بخشی از تجربه هستند.',
        'تمرین عملی: مسیر اصلی صفحه را یک بار بدون موس طی کنید. سپس متن را بزرگ کنید و بررسی کنید که محتوا یا کنترل ها از دسترس خارج نشده باشند. ابزارهای خودکار برای پیدا کردن بخشی از ایرادها مفیدند، ولی امتیاز کامل آن ها جای بررسی انسانی و تجربه کاربر را نمی گیرد.',
      ],
    },
    {
      id: 'user-needs',
      title: 'مهارت مشترک پشت این تصمیم ها؛ درک نیاز کاربر',
      paragraphs: [
        'وجه مشترک این موضوعات، حل مسئله (Problem Solving) و توجه به تجربه کاربری (User Experience یا UX) است. کاربر معمولا نمی خواهد درباره ساختار کامپوننت های ما فکر کند؛ می خواهد مقاله را پیدا کند، فرم را بفرستد یا نتیجه کارش را بفهمد. تصمیم فنی خوب باید به همین هدف کمک کند.',
        'اگر امروز از من بپرسند مهم ترین مهارت یک توسعه دهنده فرانت اند چیست، پاسخ من فقط تسلط به یک فریم ورک (Framework) نیست. توانایی پرسیدن سوال درست، گفتگو با تیم، توجه به جزئیات و بررسی نتیجه تصمیم هاست. ابزارها راه اجرای این تصمیم ها هستند.',
        'برای قابلیت بعدی، علاوه بر ظاهر، چهار سوال بنویسید: کاربر چه هدفی دارد؟ اگر داده دیر برسد یا اشتباه باشد چه می شود؟ آیا مسیر با کیبورد و صفحه کوچک قابل استفاده است؟ هم تیمی من چطور این بخش را تغییر خواهد داد؟ پاسخ همین سوال ها می تواند تعریف «تمام شدن» یک قابلیت را دقیق تر کند.',
        'به نظر شما کدام مهارت بیشتر از همه یک توسعه دهنده فرانت اند را متمایز می کند؟ و کدام تصمیم کوچک در رابط، بیشترین تفاوت را برای کاربر ایجاد می کند؟',
      ],
    },
  ],
  english: {
    title: 'The biggest lesson I learned in frontend was not JavaScript or React',
    summary:
      'Frontend goes beyond matching a design. Explore responsive experiences, maintainable code, API contracts, performance and accessibility through practical examples.',
    tags: ['Frontend development', 'User experience', 'Software engineering', 'Accessibility'],
    paragraphs: [
      'At first, I thought a frontend developer’s job was to implement the user interface according to the design. If the colors, spacing and layout matched, I assumed the main work was done.',
      'As I worked on more projects, I realized that many difficult decisions were not just about JavaScript, React or CSS. They concerned how users reach their goals in real conditions and how a team preserves that experience over time.',
      'This does not make tools less important; it gives learning them a purpose. These five areas explain why a screenshot alone cannot tell us the quality of a frontend.',
    ],
    sections: [
      {
        id: 'responsive-experience',
        title: '1. Responsive design: preserve the goal, not an identical layout',
        paragraphs: [
          'A page can look tidy on a laptop while making text, controls or navigation difficult on a phone. A good experience across devices does not require identical layouts. The user should be able to complete the main task without losing information or encountering unnecessary barriers.',
          'Consider a card footer containing an author, date and tag. Forcing them onto one line can create overflow at narrow widths. Letting them wrap neatly can be more useful than shrinking the text or hiding information.',
          'Practice: check long titles, additional items and widths between phone and desktop sizes. Ask whether the main task is still possible and whether any content has been lost, rather than judging only two fixed screenshots.',
        ],
      },
      {
        id: 'maintainability',
        title: '2. Maintainable code: write for the next reader',
        paragraphs: [
          'Working code may need changes months later. Its next reader might be a teammate or our future self. Clear names, explicit responsibilities and avoiding needless duplication make those changes easier to understand.',
          'When article cards share a structure, a reusable component lets us update behavior and presentation in one place. But splitting every few lines into another abstraction does not automatically help. A component boundary should express a meaningful responsibility.',
          'Practice: imagine the next small requirement. If adding a field means changing several copies, look for duplicated data or logic. In code review, explain important decisions and how you checked the result.',
        ],
      },
      {
        id: 'api-contracts',
        title: '3. API contracts: agreement instead of guessing',
        paragraphs: [
          'Working with backend developers involves more than receiving an endpoint address. An API contract should explain requests, responses, errors, field types, optional values and pagination.',
          'If an article response contains an author ID, does it also include the name and picture? What happens when no image exists, the list is empty or the response arrives late? Agreeing on these cases reduces scattered conditions and mistaken assumptions.',
          'Practice: review successful, empty and failed responses before connecting the interface. TypeScript helps check types in code, but a type declaration does not prove that a real network response matches it. Check incoming data at the boundary and adapt it to the interface’s needs.',
        ],
      },
      {
        id: 'performance',
        title: '4. Performance: measure while building features',
        paragraphs: [
          'A new feature can add larger images, more code or extra processing. Working on a development machine is not enough. Consider its effect on visible content and response to input, and identify the cause before attempting an optimization.',
          'An original portrait may suit a member profile but transfer more data than a tiny author avatar needs. A thumbnail offers a focused improvement whose effect can be checked through file sizes and network requests.',
          'Practice: test a production build under defined conditions and compare before and after results. A Lighthouse score is a laboratory signal, not a complete account of every user’s experience. Account for the test environment, extensions and network conditions.',
        ],
      },
      {
        id: 'accessibility',
        title: '5. Accessibility: beyond appearance',
        paragraphs: [
          'An attractive interface becomes more useful when more people can operate it. Users may navigate by keyboard, use a screen reader or enlarge text. These conditions belong in design and implementation from the start.',
          'Opening a mobile menu by clicking is only part of its behavior. Keyboard users should be able to reach links, see focus and close the menu. Clear button names, associated form labels and actionable error messages also shape the experience.',
          'Practice: complete the main journey without a mouse. Enlarge text and check that content and controls remain available. Automated tools find some issues, but a perfect score does not replace human evaluation or users’ experiences.',
        ],
      },
      {
        id: 'user-needs',
        title: 'The shared skill behind these decisions: understanding users',
        paragraphs: [
          'Problem solving and user experience connect these topics. Users generally want to find an article, submit a form or understand a result, rather than think about our component architecture. Technical decisions should help them achieve that goal.',
          'Today, my answer to the most important frontend skill is not simply framework mastery. It is asking useful questions, communicating with the team, noticing details and checking the effects of decisions. Tools make those decisions possible.',
          'For your next feature, ask four questions beyond its appearance: what is the user’s goal, what happens with late or invalid data, can the journey be completed by keyboard and on a small screen, and how will a teammate change this later?',
          'Which skill do you think most distinguishes a frontend developer? Which small interface decision makes the biggest difference to the user?',
        ],
      },
    ],
  },
}
