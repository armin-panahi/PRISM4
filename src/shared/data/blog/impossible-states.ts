import type { Article } from '../../types/content'
import cover from '../../../assets/articles/impossible-states.svg'

export const impossibleStatesArticle: Article = {
  cover,
  slug: 'impossible-states',
  authorId: 'arman-gholamali',
  publishedAt: '2026-12-10',
  title: 'حالت‌های غیرممکن را غیرممکن کن',
  summary: 'Discriminated Unions؛ حذف وضعیت‌های ناسازگار رابط کاربری با TypeScript.',
  tags: ['React', 'TypeScript'],
  paragraphs: [
    'سه state مستقل برای loading، error و data هشت ترکیب ممکن ایجاد می‌کنند؛ در مدل ساده دریافت داده فقط چهار حالت معنا دارد. نمایش هم‌زمان اسپینر و خطا نمونه‌ای از وضعیت ناسازگار است.',
    'به جای سه متغیر، یک Discriminated Union تعریف کن. فیلد status برچسب هر حالت است و TypeScript با switch نوع را محدود می‌کند (Narrowing). در حالت success داده تضمین شده است و در loading دسترسی به آن خطای نوع می‌دهد.',
    'اگر حالت refreshing اضافه شود و آن را در switch فراموش کنیم، انتساب به never خطای کامپایل می‌دهد. این تکنیک Exhaustive Checking نام دارد.',
    'FetchState<T> برای کاربران، محصولات و سفارش‌ها قابل استفاده است. می‌توان هوک useFetch<T> ساخت و با useReducer انتقال‌های مجاز را نیز کنترل کرد: idle به loading، سپس success یا error و از error با retry دوباره loading.',
    'هر وقت چند boolean یک وضعیت را توصیف می‌کنند، ادغام آن‌ها در یک union می‌تواند کد را ساده‌تر و خطاها را کمتر کند.',
  ],
  english: {
    title: 'Make impossible states unrepresentable',
    summary: 'Use discriminated unions to eliminate inconsistent UI states.',
    tags: ['React', 'TypeScript'],
    paragraphs: [
      'Three independent states for loading, error and data allow eight combinations. In a simple fetching model only four are meaningful. A spinner appearing alongside an error is an example of an inconsistent state.',
      'Replace the three variables with a discriminated union. The status field labels each variant. TypeScript narrows the type in a switch, guaranteeing data in success and rejecting access to it in loading.',
      'If a refreshing variant is added but not handled, assigning the remaining state to never causes a compile error. This is exhaustive checking.',
      'FetchState<T> works for users, products and orders. A generic useFetch<T> hook can return it, and useReducer can enforce allowed transitions: idle to loading, then success or error, with retry returning error to loading.',
      'When several booleans describe one state, a union can simplify the code and reduce bugs.',
    ],
    codeCaption: 'TypeScript example',
  },
  codeExample: {
    caption: 'نمونه کد TypeScript',
    code: `const [loading, setLoading] = useState(false)
const [error, setError] = useState<string | null>(null)
const [data, setData] = useState<User | null>(null)

// Instead:
type FetchState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string }

function UserCard({ state }: { state: FetchState<User> }) {
  switch (state.status) {
    case "idle":
      return <p>Press the button</p>
    case "loading":
      return <Spinner />
    case "success":
      return <h2>{state.data.name}</h2>
    case "error":
      return <Alert>{state.message}</Alert>
    default: {
      const _exhaustive: never = state
      return _exhaustive
    }
  }
}`,
  },
}
