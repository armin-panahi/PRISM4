import type { Article } from '../../types/content'
import cover from '../../../assets/articles/authentication-basics.svg'

export const authenticationBasicsArticle: Article = {
  cover,
  slug: 'cookies-sessions-and-tokens-explained',
  authorId: 'armin-panahi',
  publishedAt: '2026-12-05',
  title: 'چرا رزومه های PRISM4 به ورود کاربر نیاز ندارند؟',
  summary:
    'از تجربه ساخت مسیرهای عمومی رزومه تا بررسی اینکه کوکی، نشست و توکن چه زمانی برای یک پروژه واقعا لازم هستند.',
  tags: ['احراز هویت', 'مسیریابی', 'امنیت وب', 'React'],
  paragraphs: [
    'یکی از هدف های PRISM4، امکان ارسال مستقیم لینک رزومه هر عضو برای کارفرما بود. هنگام ساخت رزومه و مسیریابی، این نکته برایم مهم بود که بازدیدکننده برای دیدن اطلاعات عمومی تیم مجبور به ثبت نام یا ورود نباشد. این مثال تفاوت مسیریابی و احراز هویت را نشان می دهد.',
  ],
  sections: [
    {
      id: 'choice',
      title: 'در این پروژه چه چیزی لازم داشتیم؟',
      paragraphs: [
        'در مسیر team/:slug، برنامه شناسه موجود در آدرس را از داده اعضا پیدا می کند و رزومه همان شخص را نمایش می دهد. اگر عضوی با آن شناسه وجود نداشته باشد، صفحه ۴۰۴ نشان داده می شود. این بررسی فقط مشخص می کند کدام محتوا باید نمایش داده شود و به معنی تایید هویت بازدیدکننده نیست.',
      ],
    },
    {
      id: 'security',
      title: 'کوکی، نشست و توکن چه زمانی کاربرد دارند؟',
      paragraphs: [
        'اگر سایت بخش خصوصی یا پنل مدیریت داشت، موضوع متفاوت می شد. کوکی راهی برای نگهداری اطلاعات کوچک در مرورگر و ارسال آن ها همراه درخواست های مربوط است. نشست معمولا وضعیت ورود را در سمت سرور نگه می دارد و مرورگر شناسه آن را می فرستد. توکن نیز می تواند برای اثبات مجوز دسترسی استفاده شود. در چنین شرایطی، کنترل دسترسی باید سمت سرور انجام شود، نه فقط با پنهان کردن یک لینک در React.',
      ],
    },
    {
      id: 'persistence',
      title: 'درسی که از این نیاز گرفتم',
      paragraphs: [
        'در PRISM4 صفحات رزومه عمومی هستند و برای مشاهده آن ها نیازی به پیاده سازی سیستم ورود نداریم. البته فقط اطلاعات مناسب رزومه باید وارد داده عمومی شود. این مثال به من یادآوری می کند که راه حل فنی باید از نیاز واقعی محصول شروع شود. اضافه کردن ابزار یا معماری پیچیده، اگر مسئله ای را حل نکند، فقط نگهداری پروژه را دشوارتر می کند.',
      ],
    },
  ],
  english: {
    title: 'Why PRISM4 resume pages do not require a login',
    summary:
      'Building public resume routes made me consider when cookies, sessions and tokens are actually necessary in a web project.',
    tags: ['Authentication', 'Routing', 'Web security', 'React'],
    paragraphs: [
      'One of the main goals of PRISM4 was to give each member a resume link they could send directly to an employer. While working on the resume pages and routing, I noticed an important implication of that requirement: someone viewing public team information should not need to register or sign in first. It is also a useful example of the difference between routing and authentication.',
    ],
    sections: [
      {
        id: 'choice',
        title: 'What did this project actually need?',
        paragraphs: [
          'At team/:slug, the application looks up the member identified by the URL and displays that person’s resume. If the member does not exist, it renders the not-found page. This check determines which content to display. It does not verify the identity of the visitor.',
        ],
      },
      {
        id: 'security',
        title: 'When are cookies, sessions and tokens useful?',
        paragraphs: [
          'If the site had a private area or an administration panel, the situation would be different. A cookie allows the browser to store small pieces of information and send them with applicable requests. A session commonly keeps login state on the server, with the browser sending a session identifier. A token can also represent access authorization. In that situation, access control must be enforced on the server, not merely by hiding a React link.',
        ],
      },
      {
        id: 'persistence',
        title: 'The lesson I took from this requirement',
        paragraphs: [
          'PRISM4 resume pages are public, so viewing them does not require a login system. Of course, making a page public does not mean every piece of personal information should be published. Only information suitable for a public resume belongs in the shared data. For me, this is an example of why technical choices should follow the product’s actual needs. Adding tools or architectural complexity without a problem to solve would only make the project harder to maintain.',
        ],
      },
    ],
  },
  sources: [
    {
      title: 'PRISM4 — Resume pages (PR #7)',
      url: 'https://github.com/armin-panahi/PRISM4/pull/7',
    },
    {
      title: 'MDN: Using HTTP cookies',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies',
    },
    {
      title: 'MDN: Session management',
      url: 'https://developer.mozilla.org/en-US/docs/Web/Security/Authentication/Session_management',
    },
  ],
}
