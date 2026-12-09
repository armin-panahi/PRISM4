import type { Article } from '../../types/content'
import cover from '../../../assets/articles/generic-data-table.svg'

export const genericDataTableArticle: Article = {
  cover,
  slug: 'generic-data-table',
  authorId: 'arman-gholamali',
  publishedAt: '2026-12-10',
  title: 'جدولی که تایپ داده‌هایش را خودش می‌فهمد',
  summary: 'Generic Components؛ ساخت جدول قابل استفاده مجدد با ستون‌های type-safe.',
  tags: ['React', 'TypeScript'],
  paragraphs: [
    'کپی کردن جدول برای هر مدل داده باعث تکرار کد و خطاهای پنهان هنگام تغییر نام فیلدها می‌شود. Generic به جای any انعطاف‌پذیری را همراه با ایمنی نوع فراهم می‌کند.',
    'با Mapped Type برای هر کلید مدل یک نوع ستون می‌سازیم. [K in keyof T] روی فیلدها می‌چرخد و [keyof T] نتیجه را به union تبدیل می‌کند. بنابراین render ستون age مقدار number و ستون name مقدار string می‌گیرد.',
    'DataTable نوع T را از rows استنتاج می‌کند. قید id تضمین می‌کند هر ردیف شناسه مناسب برای key داشته باشد. در پیاده‌سازی نمونه یک cast داخلی برای فراخوانی render استفاده شده است؛ API بیرونی همچنان نوع‌دار باقی می‌ماند.',
    'در مثال User، کلید naem خطای کامپایل می‌دهد و render سن مقدار عددی دریافت می‌کند. حذف فیلد از مدل نیز ستون‌های وابسته را آشکار می‌کند. همین الگو برای onRowClick قابل استفاده است.',
    'چالش: ویژگی sortable را فقط برای ستون‌های عددی یا رشته‌ای با Conditional Types اضافه کن.',
  ],
  english: {
    title: 'A table that understands its data types',
    summary: 'Build a reusable generic table with type-safe columns.',
    tags: ['React', 'TypeScript'],
    paragraphs: [
      'Copying a table for every data model creates duplication and hidden bugs when fields are renamed. Generics provide flexibility without giving up type safety as any would.',
      'A mapped type creates a column variant for every model key. [K in keyof T] iterates over fields and [keyof T] turns the result into a union. The age renderer receives a number while name receives a string.',
      'DataTable infers T from rows. The id constraint provides a suitable row key. The sample uses an internal cast to invoke render while retaining a typed external API.',
      'In the User example, naem causes a compile error and the age renderer receives a number. Removing a model field exposes dependent columns. The pattern can also support onRowClick.',
      'Challenge: use conditional types to allow sortable only for numeric or string columns.',
    ],
    codeCaption: 'TypeScript example',
  },
  codeExample: {
    caption: 'نمونه کد TypeScript',
    code:
      'type Column<T> = {\n  [K in keyof T]: {\n    key: K\n    header: string\n    render?: (value: T[K], row: T) => React.ReactNode\n  }\n}[keyof T]\n\ntype DataTableProps<T extends { id: string | number }> = {\n  rows: T[]\n  columns: Column<T>[]\n}\n\nfunction DataTable<T extends { id: string | number }>({ rows, columns }: DataTableProps<T>) {\n  return (\n    <table>\n      <thead>\n        <tr>{columns.map((c) => <th key={String(c.key)}>{c.header}</th>)}</tr>\n      </thead>\n      <tbody>\n        {rows.map((row) => (\n          <tr key={row.id}>\n            {columns.map((c) => (\n              <td key={String(c.key)}>\n                {c.render\n                  ? (c.render as (v: unknown, r: T) => React.ReactNode)(row[c.key], row)\n                  : String(row[c.key])}\n              </td>\n            ))}\n          </tr>\n        ))}\n      </tbody>\n    </table>\n  )\n}\n\ntype User = { id: number; name: string; age: number; active: boolean }\nconst columns: Column<User>[] = [\n  { key: "name", header: "Name" },\n  { key: "age", header: "Age", render: (v) => v + " years" },\n  { key: "active", header: "Status", render: (v) => (v ? "Online" : "Offline") },\n  // { key: "naem", header: "Typo" }, // Error\n]\n<DataTable rows={users} columns={columns} />',
  },
}
