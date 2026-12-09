/** Preserve the localized heading text while highlighting one complete word. */
export function HomeSectionTitle({ title, accent }: { title: string; accent: 'brand' | 'second-word' | 'last-word' }) {
  const words = Array.from(title.matchAll(/\S+/g))
  const match = accent === 'brand' ? /4(?<=PRISM4)/.exec(title) : words[accent === 'last-word' ? words.length - 1 : 1]
  if (!match || match.index === undefined) return title
  const start = match.index
  const end = start + match[0].length

  return (
    <>
      {title.slice(0, start)}
      <span className="text-accent-text">{match[0]}</span>
      {title.slice(end)}
    </>
  )
}
