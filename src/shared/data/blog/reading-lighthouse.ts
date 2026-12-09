import type { Article } from '../../types/content'
import cover from '../../../assets/articles/cards.svg'

export const readingLighthouseArticle: Article = {
  cover,
  slug: 'reading-lighthouse',
  authorId: 'amirhossein-feizi',
  publishedAt: '2026-12-06',
  title: 'بلاگ سریع تر شد یا فقط امتیاز Lighthouse عوض شد؟',
  summary:
    'در فهرست شش مقاله ای، زمان مسدود ماندن مرورگر را قبل و بعد از سبک کردن کارت ها مقایسه کردیم. کدام عدد تجربه خواننده را بهتر توضیح می دهد؟',
  tags: ['Lighthouse', 'کارایی وب'],
  paragraphs: [
    'اولین آزمایش را روی فهرست شش مقاله ای انجام دادیم. سه امتیاز موبایل ۷۰، ۷۴ و ۶۷ بود. بعد از ساخت فهرست در زمان بیلد و جدا کردن کاورها از کد صفحه، سه اجرای دیگر ۸۶، ۷۵ و ۹۱ شدند. عدد وسط از ۷۰ به ۸۶ رسید. در بررسی بعدی همان مسیر، امتیازها ۷۲، ۸۶ و ۷۰ و میانه ۷۲ شد. پس هنوز به هدف بالای ۹۸ نرسیدیم و بهبود قبلی در این سه اجرا پایدار نبود. این نتیجه درباره همین مسیر و همین بیلد محلی است؛ خواندن مقاله روی گوشی واقعی تجربه دیگری است.',
    'قبل از هر تغییری باید معلوم باشد دقیقا چه صفحه ای را می سنجیم. گزارش صفحه خانه چیزی درباره زمان نمایش کاور مقاله در بلاگ نمی گوید. ما آدرس مستقیم بلاگ را روی بیلد پروداکشن باز کردیم. برای مقایسه هم همان آدرس، اندازه صفحه و تنظیمات محدودیت شبکه و پردازنده را نگه داشتیم. اگر وسط کار لپ تاپ مشغول ساخت پروژه دیگری باشد، مقایسه ارزش کمتری دارد.',
    'سرنخ اصلی در گزارش ما تصویر اولین کارت بود. این تصویر همان اول جلوی چشم خواننده قرار داشت، ولی برای بارگیری تنبل تنظیم شده بود. بارگیری آن را از همان ابتدا شروع کردیم و کاورهای بعدی را به مرورگر سپردیم تا هنگام نزدیک شدن به صفحه بارگیری شوند. برای دیدن اثر این تصمیم، زمان نمایش بزرگ ترین عنصر قابل مشاهده یا LCP را کنار امتیاز کلی خواندیم.',
    'در یک مقایسهٔ کوتاه روی موبایل، به مرورگر اجازه دادیم اگر فونت دیر رسید، همان فونت جایگزین را نگه دارد. امتیاز فهرست از ۶۷ به ۶۹ رسید و زمان نمایش بزرگ‌ترین عنصر از ۱٫۵ به ۰٫۸ ثانیه کاهش یافت. در عوض، زمان مسدود بودن از ۴۰۰۰ به ۴۱۶۰ میلی‌ثانیه رسید. از هر حالت یک اجرا گرفتیم؛ برای قضاوت دربارهٔ پایداری این تفاوت به تکرار نیاز داریم.',
    'بعد از تغییر فونت، چیدمان کارت‌ها را در عرض‌های کوچک به یک ستون ساده تبدیل کردیم و کارت اول را بلافاصله نمایش دادیم. زمان مسدود بودن در دو اجرای بعدی ۳۸۵۰ و ۳۶۶۰ میلی‌ثانیه بود. هر دو از ۴۱۶۰ میلی‌ثانیهٔ اجرای قبلی کمتر بودند، ولی امتیازها ۶۸ و ۶۹ شدند. فعلاً شواهدی برای افزایش امتیاز کلی نداریم.',
    'وقتی از فهرست به مقاله می‌رفتیم، همان CSS دوباره داخل HTML بود. با جدا کردن آن در یک فایل مشترک، HTML فهرست پیش از فشرده‌سازی از ۴۷٬۲۶۶ به ۲۶٬۶۹۹ بایت رسید. بازدید اول هنوز فایل سبک را لازم دارد، اما مرورگر می‌تواند آن را در صفحه‌های بعدی از کش بخواند. دو اجرای موبایل با کش سرد امتیازهای ۶۹ و ۶۸ گرفتند و LCP هر دو ۱ ثانیه بود.',
    'برای فونت شاهد دیگری داشتیم. در بخش شبکه مرورگر دیدیم که صفحه فارسی یک فایل حدود ۶۵ کیلوبایتی می گیرد؛ نسخه کامل حدود ۱۱۱ کیلوبایت بود. حتی وقتی امتیاز نوسان دارد، این اختلاف حجم قابل بررسی است. دفعه بعد که گزارش سرعت می فرستید، کنار عدد اصلی بنویسید کاربر کدام صفحه را باز کرده، چه چیزی زودتر دیده و از کجا این را فهمیده اید.',
  ],
  english: {
    title: 'Did the blog get faster, or did the Lighthouse score change?',
    summary:
      'What changed when six article cards arrived as HTML? Three runs before and after tell a more useful story than the highest score.',
    tags: ['Lighthouse', 'Web performance'],
    paragraphs: [
      'Our six-article listing scored 70, 74 and 67 on mobile. We then built the list as HTML and served the covers as separate files. The next comparison returned 86, 75 and 91. The middle score moved from 70 to 86. A later check of the same route returned 72, 86 and 70, with a median of 72. The earlier gain did not hold across these runs, and the score remains below our target of over 98. These numbers describe direct visits to one local production build under a mobile simulation. They are a starting point for checking the experience on a real phone.',
      'A useful comparison starts with the address bar. A report for the home page tells us little about when a reader sees the first article cover. We opened the blog URL directly on a production build and kept the viewport, network settings and CPU settings the same. Running another build on the laptop during one of the measurements would make the difference harder to interpret.',
      'The first card gave us a concrete lead. Its cover was already on screen when the reader arrived, yet the image was marked for lazy loading. We let the browser start loading that cover immediately and kept lazy loading for the cards farther down. We checked Largest Contentful Paint alongside the overall score to see when the main visible element actually appeared.',
      'In a short mobile comparison we let the browser keep its fallback if the web font arrived late. The listing scored 67 before and 69 after. Largest Contentful Paint fell from 1.5 to 0.8 seconds, while total blocking time increased from 4,000 to 4,160 milliseconds. We ran each version once, so the size of the improvement needs confirmation.',
      'Next we simplified the narrow-screen list to a single flex column and rendered the first card immediately. Total blocking time measured 3,850 and 3,660 milliseconds in two runs, below the previous run of 4,160. The scores were 68 and 69, so the overall score showed no clear improvement.',
      'The listing and each article used to include the same CSS in their HTML. Moving it to a shared file reduced the uncompressed listing HTML from 47,266 to 26,699 bytes. The first visit still needs the stylesheet, but later pages can reuse it from cache. Two cold mobile runs scored 69 and 68 with a one-second LCP in both.',
      'The font gave us another way to check our work. The network panel showed the Persian page requesting a file of about 65 kB, down from roughly 111 kB for the full font. That saving can be verified even on a noisy machine. When sharing a speed report, include the route, what changed for the reader, and the measurement that supports it.',
    ],
  },
  sources: [
    {
      title: 'Chrome for Developers — Lighthouse performance scoring',
      url: 'https://developer.chrome.com/docs/lighthouse/performance/performance-scoring',
    },
  ],
}
