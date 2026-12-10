export function PagePlaceholder({ title }: { title: string }) {
  return (
    <section aria-labelledby="page-title">
      <h1 id="page-title" tabIndex={-1}>
        {title}
      </h1>
      <p>این بخش در حال آماده‌سازی است.</p>
    </section>
  )
}
