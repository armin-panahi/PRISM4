import type { Article } from '../../types/content'
import cover from '../../../assets/articles/programmer-growth.svg'

export const programmerGrowthArticle: Article = {
  slug: 'five-mistakes-that-slow-programmer-growth',
  authorId: 'armin-panahi',
  publishedAt: '2026-12-05',
  cover,
  title: '۵ اشتباه که می توانند مسیر رشد یک برنامه نویس را کند کنند',
  summary:
    'از وابستگی به آموزش تا مقایسه با دیگران؛ پنج عادت که رشد یک برنامه نویس را کند می کنند و راهکارهای عملی برای تبدیل یادگیری به مهارت واقعی.',
  tags: ['یادگیری برنامه نویسی', 'حل مسئله', 'مهندسی نرم افزار', 'Git'],
  paragraphs: [
    'به نظرم یکی از مهم ترین چالش های برنامه نویسی، فقط یاد گرفتن یک زبان برنامه نویسی (Programming Language) یا فریم ورک (Framework) جدید نیست؛ شناختن مسیر یادگیری و عادت هایی است که ممکن است بی سر و صدا جلوی پیشرفت ما را بگیرند. گاهی ساعت های زیادی آموزش می بینیم، اما وقتی با یک مسئله تازه روبه رو می شویم، هنوز نمی دانیم از کجا شروع کنیم.',
    'هدف یادگیری این است که بتوانیم مسئله را بفهمیم، راه حل مناسب پیدا کنیم و نرم افزاری بسازیم که قابل اعتماد و قابل تغییر باشد. تعداد دوره های تمام شده یا ابزارهایی که نامشان را می دانیم، به تنهایی نشان نمی دهد چقدر به این هدف نزدیک شده ایم. در ادامه، پنج اشتباه رایج و چند تمرین عملی برای فاصله گرفتن از آن ها را مرور می کنم.',
  ],
  sections: [
    {
      id: 'problem-solving',
      title: '۱. یادگیری زبان ها بدون تقویت مهارت حل مسئله (Problem Solving)',
      paragraphs: [
        'شناخت قواعد نوشتن کد (Syntax) و قابلیت های یک زبان ضروری است، اما دانستن اینکه یک دستور چطور نوشته می شود با تشخیص زمان مناسب استفاده از آن فرق دارد. پیش از انتخاب ابزار باید بدانیم ورودی چیست، خروجی مورد انتظار کدام است و چه محدودیت هایی داریم. راه حل مناسب هم همیشه پیچیده ترین یا سریع ترین راه حل روی کاغذ نیست؛ باید با نیاز و اندازه مسئله تناسب داشته باشد.',
        'برای مثال، پیش از نوشتن فیلتر محصولات یک فروشگاه، مشخص کنید جستجو روی کدام فیلدها انجام می شود، فیلتر دسته بندی چه ارتباطی با عبارت جستجو دارد و اگر نتیجه ای پیدا نشد چه چیزی نمایش داده می شود. همین پرسش ها مسئله مبهم «یک فیلتر بساز» را به چند تصمیم روشن تبدیل می کنند.',
        'تمرین عملی: قبل از کدنویسی، مسئله را با زبان ساده توضیح بدهید. یک ورودی معمولی، یک حالت خالی و یک حالت مرزی (Edge Case) بنویسید. سپس راه حل را به چند قدم کوچک تقسیم کنید و پس از پیاده سازی، خروجی را با همان مثال ها بسنجید. هدف این تمرین، فکر کردن پیش از تایپ کردن است.',
      ],
    },
    {
      id: 'tutorial-dependency',
      title: '۲. محدود ماندن به پروژه های آموزشی و کپی کردن کد',
      paragraphs: [
        'دوره آموزشی نقطه شروع خوبی است، اما مدرس معمولا تصمیم های دشوار را پیش از ضبط گرفته است. وقتی فقط مراحل او را تکرار می کنیم، نتیجه کار را می بینیم، ولی فرصت انتخاب، اشتباه کردن و اصلاح مسیر کمتر می شود. این موضوع به معنی کنار گذاشتن آموزش نیست؛ باید بین تماشا کردن و ساختن مستقل تعادل برقرار کنیم.',
        'بعد از یک آموزش، نسخه کوچکی از پروژه را بدون نگاه کردن به کد مدرس بسازید و یک نیاز تازه به آن اضافه کنید. مثلا اگر یک فهرست ساده ساخته اید، حالت بارگذاری (Loading State)، خطای دریافت اطلاعات، نتیجه خالی و امکان تلاش دوباره را هم طراحی کنید. این جزئیات شما را با رفتار واقعی برنامه روبه رو می کنند.',
        'تمرین عملی: پروژه ای انتخاب کنید که بتوانید نسخه اولیه آن را تمام کنید. معیار پایان مشخص داشته باشید، مثل «کاربر بتواند موردی اضافه کند، آن را جستجو کند و خطاها را بفهمد». مراجعه به مستندات و کمک گرفتن طبیعی است؛ نکته این است که بتوانید دلیل هر بخش از کد و تغییر لازم برای یک نیاز تازه را توضیح بدهید.',
      ],
    },
    {
      id: 'git-habits',
      title: '۳. جدی نگرفتن گیت (Git) و عادت های حرفه ای توسعه',
      paragraphs: [
        'گیت فقط محلی برای نگهداری آخرین نسخه فایل ها نیست. تاریخچه تغییرات کمک می کند بفهمیم چه چیزی عوض شده، چرا عوض شده و هنگام بروز مشکل کجا را باید بررسی کنیم. شروع این عادت ها را لازم نیست تا اولین شغل یا اولین پروژه تیمی عقب بیندازیم.',
        'از همان پروژه های کوچک، تغییرات مرتبط را در کامیت های مشخص (Commit) ثبت کنید و قبل از ثبت، تفاوت فایل ها (Diff) را بخوانید. یک اصلاح ظاهری، تغییر مدل داده و رفع خطای مسیر را بی دلیل در یک کامیت بزرگ جمع نکنید. شاخه (Branch) و ادغام (Merge) از مفاهیم گیت هستند؛ پول ریکوئست (Pull Request) و بازبینی کد (Code Review) هم در سرویس هایی مانند گیت هاب (GitHub)، گفتگو درباره تغییرات را منظم می کنند.',
        'تمرین عملی: برای هر تغییر یک هدف کوتاه بنویسید، فقط فایل های مرتبط را انتخاب کنید و توضیح بدهید چگونه نتیجه را بررسی کرده اید. فایل تنظیمات محرمانه و کلیدهای دسترسی را وارد مخزن نکنید. تاریخچه خوب باید بازتاب کار واقعی باشد؛ لازم نیست برای حرفه ای دیده شدن، تعداد کامیت ها را زیاد کنیم.',
      ],
    },
    {
      id: 'fundamentals',
      title:
        '۴. نادیده گرفتن مبانی علوم کامپیوتر (Computer Science) و مهندسی نرم افزار (Software Engineering)',
      paragraphs: [
        'ابزارها و فریم ورک ها به ساختن محصول کمک می کنند، اما فهم رفتار آن ها به مبانی وابسته است. ساختمان داده (Data Structure)، الگوریتم (Algorithm)، پیچیدگی زمانی (Time Complexity) و فضایی (Space Complexity)، شبکه (Networking)، پایگاه داده (Database) و اصول طراحی نرم افزار (Software Design) فقط موضوعات امتحانی نیستند؛ در تصمیم های روزمره توسعه هم حضور دارند.',
        'مثلا وقتی یک فهرست بزرگ کند می شود، شناخت هزینه پردازش کمک می کند به جای تغییر تصادفی کد، مسیر جستجو را محدود کنیم. وقتی یک درخواست شبکه شکست می خورد، باید بین خطای ارتباط، پاسخ ناموفق سرور و داده نامعتبر تفاوت بگذاریم. البته انتخاب روش بهینه باید با اندازه گیری و نیاز واقعی همراه باشد؛ پیچیده کردن زودهنگام کد هم هزینه دارد.',
        'تمرین عملی: هر هفته یک مفهوم پایه را به مسئله ای از پروژه وصل کنید. هزینه دو روش جستجو را مقایسه کنید، چرخه یک درخواست شبکه را توضیح بدهید یا دلیل جدا کردن منطق داده از رابط کاربری (User Interface) را بنویسید. لازم نیست قبل از ساختن اولین پروژه همه مبانی را تمام کنید؛ یادگیری و ساختن می توانند هم زمان جلو بروند.',
      ],
    },
    {
      id: 'comparison',
      title: '۵. مقایسه مداوم مسیر خودمان با دیگران',
      paragraphs: [
        'دیدن کار دیگران می تواند الهام بخش باشد، اما مقایسه نتیجه چند سال تجربه آن ها با شروع مسیر خودمان، تصویر منصفانه ای نمی سازد. معمولا خروجی نهایی را می بینیم، نه تمرین ها، اشتباه ها و شرایطی را که پشت آن بوده است. سرعت یادگیری، فرصت تمرین و مسئولیت های زندگی افراد یکسان نیست.',
        'به جای سنجیدن پیشرفت با تعداد فریم ورک ها یا ساعت حضور پشت میز، به توانایی های قابل مشاهده نگاه کنید: آیا می توانید خطایی را بهتر توضیح بدهید؟ آیا بخشی از پروژه را مستقل بسازید؟ آیا کد ماه قبل خودتان را ساده تر و خواناتر کنید؟ این نشانه ها از مقایسه دائمی رزومه ها کاربردی تر هستند.',
        'تمرین عملی: در پایان هر هفته سه مورد کوتاه ثبت کنید؛ چه چیزی یاد گرفتم، کجا گیر کردم و قدم بعدی چیست. برنامه را با شرایط خودتان تنظیم کنید و برای استراحت هم جا بگذارید. استمرار به معنی کار کردن بدون وقفه یا پیشرفت یکسان در همه روزها نیست.',
      ],
    },
    {
      id: 'next-step',
      title: 'از دانستن تا عمل؛ یک قدم قابل انجام انتخاب کنید',
      paragraphs: [
        'برای اصلاح این عادت ها لازم نیست همه چیز را یک باره تغییر بدهیم. یک پروژه کوچک انتخاب کنید، مسئله و معیار پایانش را بنویسید، اولین بخش را مستقل بسازید و تغییراتش را با توضیح روشن ثبت کنید. بعد یک مشکل واقعی را بررسی کنید و یادگیری آن را به برنامه هفته بعد ببرید.',
        'به نظرم یک برنامه نویس خوب کسی نیست که همه چیز را بلد باشد؛ کسی است که پرسش درست می پرسد، تصمیم هایش را بررسی می کند و از اشتباهاتش یاد می گیرد. قرار نیست هر روز از دیگران جلو بزنیم؛ مهم این است که در طول زمان، دانسته هایمان را به توانایی ساختن و حل مسئله تبدیل کنیم.',
        'شما کدام یک از این عادت ها را در مسیر یادگیری خودتان دیده اید؟ اگر بخواهید فقط یک تغییر کوچک در شیوه یادگیری این هفته بدهید، آن تغییر چه خواهد بود؟',
      ],
    },
  ],
  english: {
    title: '5 mistakes that can slow a programmer’s growth',
    summary:
      'From tutorial dependency to constant comparison: five habits that can slow your progress, with practical ways to turn learning into real skills.',
    tags: ['Learning to code', 'Problem solving', 'Software engineering', 'Git'],
    paragraphs: [
      'In my view, learning to program is not only about picking up another language or framework. It also means noticing habits that quietly limit our progress. We can spend hours watching tutorials and still struggle to decide where to begin with an unfamiliar problem.',
      'The goal is to understand a problem, choose an appropriate solution and build software that is reliable and easy to change. Completed courses and familiar tool names do not tell the whole story. Here are five common mistakes and practical ways to move beyond them.',
    ],
    sections: [
      {
        id: 'problem-solving',
        title: '1. Learning syntax without practicing problem solving',
        paragraphs: [
          'Knowing how to write an instruction is different from knowing when to use it. Identify the inputs, expected outputs and constraints before choosing a tool. An appropriate solution fits the problem; it is not necessarily the most elaborate or theoretically fastest one.',
          'Before building a product filter, decide which fields are searchable, how category filters interact with the search term and what happens when nothing matches. These questions turn a vague request into concrete decisions.',
          'Practice: describe the problem in plain language. Write down a typical input, an empty case and a boundary case. Break the solution into small steps, then check the implementation against those examples.',
        ],
      },
      {
        id: 'tutorial-dependency',
        title: '2. Staying inside tutorials and copying code',
        paragraphs: [
          'Tutorials are useful starting points, but the instructor has often made the difficult decisions before recording. Following the steps gives us a result without always giving us practice in choosing, failing and adapting. The aim is to balance guided learning with independent work.',
          'Rebuild a small version without looking at the instructor’s code, then add a new requirement. For a simple list, consider loading states, failed requests, empty results and retries. These details expose the behavior a real application needs.',
          'Practice: choose a project you can finish and define what completion means. Consulting documentation and asking for help are normal. What matters is being able to explain the code and adapt it to a new requirement.',
        ],
      },
      {
        id: 'git-habits',
        title: '3. Postponing Git and professional development habits',
        paragraphs: [
          'Git does more than store the latest files. History helps explain what changed, why it changed and where to investigate a problem. You can develop these habits before your first job or team project.',
          'Keep related changes together and read the diff before committing. Avoid combining unrelated styling, data model changes and routing fixes. Branching and merging are Git concepts; pull requests and reviews on platforms such as GitHub organize discussion around changes.',
          'Practice: write a short goal for a change, select only relevant files and explain how you checked the result. Keep secrets out of the repository. Useful history reflects the real work; increasing commit counts for appearances is not the goal.',
        ],
      },
      {
        id: 'fundamentals',
        title: '4. Ignoring computer science and software engineering fundamentals',
        paragraphs: [
          'Frameworks help us build products, while fundamentals help us understand their behavior. Data structures, algorithms, complexity, networking, databases and software design appear in everyday decisions, not only in exams.',
          'When a large list becomes slow, understanding processing costs helps guide an investigation. When a request fails, distinguish connection problems, unsuccessful server responses and invalid data. Optimize based on measurements and actual needs; premature complexity has a cost too.',
          'Practice: connect one foundational concept to your project each week. Compare search approaches, explain a request lifecycle or describe why data logic is separate from the interface. You do not need to finish studying every fundamental before building something.',
        ],
      },
      {
        id: 'comparison',
        title: '5. Constantly comparing your progress with others',
        paragraphs: [
          'Other people’s work can inspire us, but comparing their years of experience with our starting point is not a fair measure. We see the finished result, not every attempt or the circumstances behind it. Available time and responsibilities differ.',
          'Look for observable abilities rather than counts of frameworks or hours at a desk. Can you explain a bug more clearly, build a feature independently or simplify code you wrote last month?',
          'Practice: record what you learned, where you got stuck and your next step at the end of each week. Make room for rest. Consistency does not require uninterrupted work or identical progress every day.',
        ],
      },
      {
        id: 'next-step',
        title: 'Turn one lesson into a practical next step',
        paragraphs: [
          'You do not need to change every habit at once. Pick a small project, define the problem and completion criteria, build its first part independently and record the changes clearly. Investigate one real difficulty and use it to shape your next week of learning.',
          'In my view, a good programmer is not someone who knows everything. It is someone who asks useful questions, evaluates decisions and learns from mistakes. The goal is to turn knowledge into the ability to build and solve problems over time.',
          'Which of these habits have you noticed in your own learning? If you could make one small change this week, what would it be?',
        ],
      },
    ],
  },
}
