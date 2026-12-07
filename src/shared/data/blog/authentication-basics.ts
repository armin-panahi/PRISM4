import type { Article } from '../../types/content'
import cover from '../../../assets/articles/authentication-basics.svg'

export const authenticationBasicsArticle: Article = {
  cover,
  slug: 'cookies-sessions-and-tokens-explained',
  authorId: 'armin-panahi',
  publishedAt: '2026-12-05',
  title: 'کوکی (Cookie)، نشست (Session) و توکن (Token) چه تفاوتی دارند؟',
  summary:
    'چرا بعد از بستن مرورگر هنوز وارد حساب هستیم؟ تفاوت کوکی، نشست و توکن، نقش JWT و نکات نگهداری امن اعتبارنامه ها را با مثال مرور می کنیم.',
  tags: ['احراز هویت', 'توسعه وب', 'امنیت وب', 'مهندسی نرم افزار'],
  paragraphs: [
    'یکی از سوال های رایج در توسعه وب این است: اگر کاربر مرورگر را ببندد، سایت چگونه هنوز او را می شناسد؟ پاسخ فقط نام یک فناوری نیست؛ به محل نگهداری اعتبارنامه، شیوه ارسال آن و سیاست اعتبارسنجی سرور بستگی دارد.',
    'کوکی (Cookie)، نشست (Session) و توکن (Token) را اغلب کنار هم می شنویم، اما این سه در یک سطح نیستند. در این مقاله نقش آن ها را بررسی می کنم تا انتخاب معماری از حفظ کردن چند تعریف فراتر برود. این متن یک راهنمای مفهومی است، نه پیاده سازی کامل یک سیستم ورود.',
  ],
  sections: [
    {
      id: 'cookies',
      title: 'کوکی (Cookie)؛ سازوکار ذخیره و ارسال داده در مرورگر',
      paragraphs: [
        'کوکی مقدار کوچکی از داده است که مرورگر برای یک سایت نگه می دارد؛ لازم نیست همیشه یک فایل متنی مستقل باشد. سرور می تواند با هدر Set-Cookie آن را تنظیم کند و مرورگر در درخواست های واجد شرایط، مقدارش را در هدر Cookie بفرستد. دامنه، مسیر و ویژگی های کوکی محدوده ارسال آن را تعیین می کنند.',
        'زبان انتخابی یا شناسه سبد خرید می توانند در کوکی قرار بگیرند. در ورود مبتنی بر نشست نیز معمولا شناسه نشست (Session ID) در آن نگهداری می شود. اما «فقط یک شناسه» به معنی بی خطر بودن نیست: اگر همان شناسه برای دسترسی کافی باشد، افشای آن ممکن است حساب را در معرض سوءاستفاده قرار دهد. رمز عبور را نباید در کوکی ذخیره کرد.',
        'پس کوکی به تنهایی روش احراز هویت نیست؛ یک سازوکار مرورگر است که می تواند حامل تنظیمات، شناسه نشست یا حتی توکن باشد.',
      ],
    },
    {
      id: 'sessions',
      title: 'نشست (Session)؛ نگهداری وضعیت ورود در سمت سرور',
      paragraphs: [
        'در الگوی رایج نشست سمت سرور، پس از بررسی اطلاعات ورود، سرور یک شناسه تصادفی و غیرقابل پیش بینی ایجاد می کند و رکورد مربوط به آن را نگه می دارد. این رکورد می تواند به کاربر و زمان انقضا اشاره کند. شناسه به مرورگر داده می شود و در درخواست بعدی، سرور با استفاده از آن وضعیت نشست را پیدا می کند.',
        'رکورد می تواند در پایگاه داده یا یک محل ذخیره مشترک بین چند سرور باشد؛ نشست الزاما فقط داخل حافظه یک پردازش نیست. پس چند سروری بودن برنامه هم به خودی خود مانع استفاده از نشست نمی شود.',
        'خروج از حساب باید نشست را در سرور بی اعتبار کند و کوکی مرورگر را هم حذف کند. حذف کوکی به تنهایی نسخه سرقت شده شناسه را باطل نمی کند. شناسه نشست نیز پس از ورود یا تغییر سطح دسترسی باید نوسازی شود تا خطر تثبیت نشست (Session Fixation) کاهش یابد.',
      ],
    },
    {
      id: 'tokens',
      title: 'توکن (Token)؛ یک اعتبارنامه، نه تضمین بی وضعیت بودن (Stateless)',
      paragraphs: [
        'توکن اصطلاحی کلی برای مقداری است که هنگام بررسی هویت یا مجوز دسترسی استفاده می شود. برای نمونه، یک رابط برنامه نویسی کاربردی (API) می تواند توکن دسترسی (Access Token) را در هدر Authorization با الگوی Bearer دریافت کند. دارنده چنین توکنی ممکن است بتواند از مجوزهای آن استفاده کند؛ پس محرمانه نگه داشتن آن اهمیت دارد.',
        'توکن مبهم (Opaque Token) ممکن است فقط یک مقدار تصادفی باشد و سرور برای فهمیدن وضعیت آن به رکورد ذخیره شده یا سرویس صادرکننده مراجعه کند. در مقابل، بعضی توکن ها ادعاهایی مانند صادرکننده، مخاطب و زمان انقضا را درون خود دارند.',
        'بنابراین استفاده از توکن به معنی حذف وضعیت سرور نیست. اعتبارسنجی محلی یک توکن خودبسنده (Self-contained Token) می تواند نیاز به مراجعه به مخزن نشست را کم کند، ولی خروج، ابطال، توکن تازه سازی (Refresh Token) و تغییر دسترسی ها همچنان به طراحی مشخص نیاز دارند. شناسه نشست هم در معنای کلی می تواند نوعی توکن باشد.',
      ],
    },
    {
      id: 'jwt',
      title: 'جایگاه توکن وب JSON (JWT)؛ امضا (Signing) با رمزگذاری (Encryption) فرق دارد',
      paragraphs: [
        'JWT قالبی برای نمایش مجموعه ای از ادعاهاست؛ مترادف همه توکن ها نیست. یک JWT امضاشده در قالب رایج JWS، صحت و دست نخوردن داده را قابل بررسی می کند، اما محتوای آن را محرمانه نمی کند. بخش داده معمولا قابل خواندن است؛ قرار دادن اطلاعات حساس در آن صرفا با تکیه بر امضا درست نیست. قالب رمزگذاری شده JWE موضوع جداگانه ای است.',
        'رمزگشایی ساختار داده (Decoding) با اعتبارسنجی (Validation) فرق دارد. سرویس دریافت کننده باید امضا، الگوریتم مورد انتظار و ادعاهای لازم مانند صادرکننده (Issuer)، مخاطب (Audience) و زمان انقضا (Expiration) را مطابق پروتکل بررسی کند. دریافت یک ساختار معتبر JSON برای اعتماد کردن به کاربر کافی نیست.',
      ],
    },
    {
      id: 'persistence',
      title: 'چرا بعد از بستن مرورگر هنوز وارد حساب هستیم؟',
      paragraphs: [
        'کوکی می تواند تاریخ انقضا داشته باشد و پس از بسته شدن مرورگر باقی بماند. کوکی بدون زمان انقضای صریح معمولا کوکی نشست مرورگر (Session Cookie) نامیده می شود، اما قابلیت بازیابی نشست در بعضی مرورگرها می تواند آن را هم برگرداند. این نشست مرورگر با رکورد نشست سمت سرور یکی نیست.',
        'ورود پس از باز کردن دوباره مرورگر به چند شرط وابسته است: اعتبارنامه هنوز در دسترس باشد، کلاینت آن را ارسال کند و سرور هم آن را معتبر بداند. یک کوکی باقی مانده با نشست منقضی شده، ورود معتبر ایجاد نمی کند. ویژگی «مرا به خاطر بسپار» نیز به سیاست نگهداری و تمدید ورود بستگی دارد، نه صرفا انتخاب واژه نشست یا توکن.',
      ],
    },
    {
      id: 'security',
      title: 'امنیت؛ محل نگهداری و شیوه ارسال هر دو مهم اند',
      paragraphs: [
        'برای کوکی احراز هویت، Secure ارسال را به ارتباط امن محدود می کند و HttpOnly مانع خواندن مستقیم آن توسط جاوااسکریپت (JavaScript) صفحه می شود. SameSite نیز ارسال در برخی درخواست های بین سایتی را محدود می کند. مقدار مناسب آن به جریان ورود و نیاز برنامه بستگی دارد.',
        'HttpOnly همه پیامدهای حمله اسکریپت نویسی بین سایتی (XSS) را از بین نمی برد؛ اسکریپت مخرب ممکن است از داخل مرورگر کاربر درخواست بفرستد. چون کوکی خودکار ارسال می شود، دفاع در برابر جعل درخواست بین سایتی (CSRF) هم لازم است و SameSite فقط بخشی از این دفاع است.',
        'داده ذخیره شده در حافظه محلی مرورگر (localStorage) برای جاوااسکریپت همان مبدا قابل دسترسی است و محافظت HttpOnly ندارد. انتخاب آن به عنوان محل توکن نباید صرفا از روی راحتی باشد. قرار دادن توکن داخل کوکی هم به تنهایی امنیت کامل ایجاد نمی کند؛ انقضا، ابطال و دامنه دسترسی باید کنار هم بررسی شوند.',
      ],
    },
    {
      id: 'choice',
      title: 'برای پروژه جدید کدام را انتخاب کنیم؟',
      paragraphs: [
        'به نظرم سوال بهتر این است: چه کلاینت هایی داریم، اعتبارنامه چگونه منتقل می شود و چه زمانی باید بتوانیم دسترسی را قطع کنیم؟ برای وب سایتی که مرورگر با سرور خود برنامه کار می کند، نشست سمت سرور همراه با کوکی محافظت شده می تواند نقطه شروع قابل فهمی باشد. برای API مورد استفاده چند کلاینت، توکن دسترسی هم می تواند مناسب باشد؛ اما لازم نیست حتما JWT باشد.',
        'در یک مثال ساده، مرورگر شناسه نشست را با کوکی می فرستد؛ سرور آن را بررسی می کند و سپس جداگانه تصمیم می گیرد کاربر اجازه ویرایش یک مقاله را دارد یا نه. ورود معتبر، مجوز انجام هر عملی نیست. همین تفکیک باید در معماری توکنی هم رعایت شود.',
        'کوکی به ذخیره و انتقال داده مربوط است، نشست سمت سرور به نگهداری وضعیت و توکن به اعتبارنامه ای که بررسی می شود. این سه رقیب مستقیم نیستند. پیش از انتخاب، جریان ورود، انقضا، خروج و درخواست غیرمجاز را مشخص کنید؛ سپس ابزار مناسب را انتخاب کنید. شما برای پروژه خودتان کدام نیاز را مهم تر می دانید؟',
      ],
    },
  ],
  english: {
    title: 'Cookies, sessions and tokens: what is the difference?',
    summary:
      'Why can login survive closing the browser? Explore cookies, server-side sessions, tokens, JWTs and the security tradeoffs behind persistent authentication.',
    tags: ['Authentication', 'Web development', 'Web security', 'Software engineering'],
    paragraphs: [
      'How can a website recognize you after you close the browser? The answer depends on where a credential is kept, how it is sent and whether the server still accepts it.',
      'Cookies, sessions and tokens describe different roles. Understanding those roles helps us move beyond memorized definitions and make informed design decisions. This is a conceptual guide, not a complete login implementation.',
    ],
    sections: [
      {
        id: 'cookies',
        title: 'Cookies: browser storage and automatic transmission',
        paragraphs: [
          'A cookie is a small piece of data a browser keeps for a site, not necessarily a separate text file. A server can set it with Set-Cookie, and the browser sends it in eligible requests through the Cookie header. Domain, path and cookie attributes determine its scope.',
          'Cookies can carry preferences, a cart identifier or a session ID. An identifier is not harmless merely because it contains no profile details: if possession grants access, disclosure can compromise an account. Passwords should not be stored in cookies.',
          'A cookie is not an authentication scheme by itself. It is a browser mechanism that can carry settings, a session identifier or a token.',
        ],
      },
      {
        id: 'sessions',
        title: 'Sessions: keeping login state on the server',
        paragraphs: [
          'In a typical server-side session scheme, the server verifies login details, creates an unpredictable random identifier and stores a corresponding record. That record can reference a user and an expiry time. The browser receives the identifier, and subsequent requests let the server look up the session.',
          'The record can live in a database or shared store rather than only in one process. Running multiple servers does not inherently rule out sessions.',
          'Logout should invalidate the server-side session and remove its browser cookie. Deleting the cookie alone does not invalidate a stolen identifier. Regenerate session IDs after authentication or privilege changes to reduce session fixation risks.',
        ],
      },
      {
        id: 'tokens',
        title: 'Tokens: credentials, not a guarantee of statelessness',
        paragraphs: [
          'A token is a broad term for a value presented when establishing identity or checking access. An API may accept an access token in the Authorization header using the Bearer scheme. Possession can be sufficient to use its permissions, so keeping it confidential matters.',
          'An opaque token can be a random value whose status is obtained from stored data or its issuer. A self-contained token can instead carry claims such as issuer, audience and expiry.',
          'Tokens do not automatically eliminate server state. Local validation can reduce session-store lookups, but logout, revocation, refresh tokens and permission changes still need explicit design. In the broader sense, a session identifier is also a kind of token.',
        ],
      },
      {
        id: 'jwt',
        title: 'JWT: signing is not encryption',
        paragraphs: [
          'JWT is a claims representation format, not a synonym for every token. A commonly used signed JWT in JWS form protects integrity but does not hide its payload. The data is usually readable; a signature is not a reason to include secrets. Encrypted JWE representations are a separate option.',
          'Decoding is not validation. A receiving service must check the expected signature and algorithm, along with required claims such as issuer, audience and expiration under the relevant protocol. Successfully parsing JSON does not establish trust.',
        ],
      },
      {
        id: 'persistence',
        title: 'Why can login survive closing the browser?',
        paragraphs: [
          'A persistent cookie can remain after the browser closes. A cookie without explicit expiry is commonly called a browser session cookie, but session restoration can bring it back in some browsers. A browser session and a server-side session record are different concepts.',
          'Recognition after reopening requires an available credential, a client that sends it and a server that still accepts it. A surviving cookie for an expired server session does not provide valid login. Remember-me behavior depends on retention and renewal policies, not simply on choosing sessions or tokens.',
        ],
      },
      {
        id: 'security',
        title: 'Security depends on storage and transmission',
        paragraphs: [
          'For authentication cookies, Secure restricts transmission to secure connections and HttpOnly prevents direct reading by page JavaScript. SameSite restricts some cross-site sending. Its appropriate value depends on the login flow and application requirements.',
          'HttpOnly does not stop every consequence of XSS: malicious code may still make requests from the user’s browser. Automatic cookie transmission also requires CSRF defenses, with SameSite forming only part of the solution.',
          'localStorage is accessible to same-origin JavaScript and has no HttpOnly protection. Do not select token storage purely for convenience. Putting a token in a cookie is not a complete security solution either; expiry, revocation and scope belong in the same design.',
        ],
      },
      {
        id: 'choice',
        title: 'Choosing an approach for a new project',
        paragraphs: [
          'I would start with the clients, how credentials travel and when access must be revoked. For a website whose browser talks to its own server, a server-side session with a protected cookie can be an understandable starting point. Access tokens can suit APIs serving multiple clients, without necessarily being JWTs.',
          'For example, a browser sends a session identifier in a cookie, the server validates it, and then separately checks whether the user may edit an article. Being logged in is not permission to do everything. Token-based systems need the same distinction.',
          'Cookies concern storage and transmission, server-side sessions concern state, and tokens are credentials to validate. They are not direct alternatives. Sketch login, expiry, logout and denied requests before choosing the tools. Which requirement matters most for your project?',
        ],
      },
    ],
  },
  sources: [
    {
      title: 'MDN: Using HTTP cookies',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies',
    },
    {
      title: 'MDN: Session management',
      url: 'https://developer.mozilla.org/en-US/docs/Web/Security/Authentication/Session_management',
    },
    {
      title: 'RFC 7662: OAuth token introspection',
      url: 'https://www.rfc-editor.org/rfc/rfc7662.html',
    },
    { title: 'RFC 7519: JSON Web Token', url: 'https://www.rfc-editor.org/rfc/rfc7519.html' },
  ],
}
