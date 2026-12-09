import type { Article } from '../../types/content'
import cover from '../../../assets/articles/type-safe-router.svg'

export const typeSafeRouterArticle: Article = {
  cover,
  slug: 'type-safe-router',
  authorId: 'arman-gholamali',
  publishedAt: '2026-12-10',
  title: 'روتری که غلط املایی را قبل از اجرا می‌گیرد',
  summary: 'استخراج پارامترهای مسیر با Template Literal Types.',
  tags: ['React', 'TypeScript'],
  paragraphs: [
    'یک حرف اشتباه در آدرس /usrs/42 می‌تواند کاربر را به صفحه ۴۰۴ بفرستد. TypeScript می‌تواند مسیرهای نامعتبر را پیش از اجرا تشخیص دهد.',
    'ابتدا مسیرهای معتبر را به صورت union از string literal تعریف می‌کنیم تا autocomplete و بررسی نوع داشته باشیم. سپس با Template Literal Types و infer پارامترهای بعد از دونقطه را استخراج می‌کنیم.',
    'ExtractParams برای مسیر /users/:id/posts/:postId نوعی با دو فیلد id و postId از نوع string می‌سازد. این محاسبه نوع در زمان کامپایل انجام می‌شود.',
    'تابع buildUrl پارامترها را با encodeURIComponent جایگزین می‌کند و TypedLink مسیر و پارامترها را به هم مرتبط می‌کند. در مسیرهای پارامتردار، نام اشتباه یا پارامتر جاافتاده در نمونه‌های مستقیم خطای نوع می‌دهد.',
    'اگر مسیر تغییر کند، کامپایلر به پیدا کردن لینک‌های وابسته کمک می‌کند. نوع‌های بازگشتی بسیار عمیق ممکن است کامپایلر را کند کنند. برای تمرین ExtractParams را خودت بنویس و سپس TanStack Router را بررسی کن.',
  ],
  english: {
    title: 'A router that catches typos before runtime',
    summary: 'Extract route parameters with template literal types.',
    tags: ['React', 'TypeScript'],
    paragraphs: [
      'A typo such as /usrs/42 can send a reader to a 404 page. TypeScript can catch invalid route patterns before runtime.',
      'First define valid paths as a union of string literals for autocomplete and type checking. Then use template literal types and infer to extract parameters after colons.',
      'ExtractParams turns /users/:id/posts/:postId into an object type with string fields id and postId. This type computation happens at compile time.',
      'buildUrl substitutes encoded parameter values, and TypedLink connects a route to its parameters. For parameterized routes, missing or misspelled properties in direct examples produce type errors.',
      'When a route changes, the compiler helps locate dependent links. Very deep recursive types can slow compilation. Try implementing ExtractParams yourself, then explore TanStack Router.',
    ],
    codeCaption: 'TypeScript example',
  },
  codeExample: {
    caption: 'نمونه کد TypeScript',
    code:
      'type RoutePath =\n  | "/about"\n  | "/users/:id"\n  | "/users/:id/posts/:postId"\n\ntype ExtractParams<Path extends string> =\n  Path extends `${string}:${infer Param}/${infer Rest}`\n    ? { [K in Param | keyof ExtractParams<Rest>]: string }\n    : Path extends `${string}:${infer Param}`\n      ? { [K in Param]: string }\n      : {}\n\nfunction buildUrl<P extends RoutePath>(path: P, params: ExtractParams<P>) {\n  return path.replace(/:(\\w+)/g, (_, key: string) =>\n    encodeURIComponent((params as Record<string, string>)[key])\n  )\n}\n\nfunction TypedLink<P extends RoutePath>(props: { to: P; params: ExtractParams<P> }) {\n  return <a href={buildUrl(props.to, props.params)}>Go</a>\n}\n\n<TypedLink to="/users/:id/posts/:postId" params={{ id: "7", postId: "42" }} />\n\n// Error: missing postId\n// <TypedLink to="/users/:id/posts/:postId" params={{ id: "7" }} />',
  },
}
