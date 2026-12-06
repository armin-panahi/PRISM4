// The listing and its links are already HTML. Only the three header controls need JavaScript.
const doc = globalThis.document
const root = doc.getElementById('root')
const other = doc.getElementById('other-language').content
function preference(key, value) {
  try {
    if (value === undefined) return globalThis.localStorage.getItem(key)
    globalThis.localStorage.setItem(key, value)
  } catch {
    // In-memory controls still work when the browser blocks storage.
  }
}
let light = preference('prism4-theme') === 'light'
function applyTheme() {
  root.firstElementChild.dataset.theme = light ? 'light' : 'dark'
  const button = root.querySelector('[data-action="theme"]')
  button.setAttribute('aria-pressed', String(light))
  button.textContent = light ? '☾' : '☼'
}
const descriptions = {
  fa: doc.head.querySelector('meta[name="description"]').content,
  en: other.querySelector('meta[name="description"]').content,
}
other.querySelector('meta[name="description"]').remove()
function switchLanguage() {
  const next = other.querySelector('#blog-top')
  other.append(root.firstElementChild)
  root.append(next)
  doc.documentElement.lang = next.lang
  doc.documentElement.dir = next.dir
  doc.title = next.querySelector('h1').dataset.documentTitle || next.querySelector('h1').textContent
  doc.head.querySelector('meta[name="description"]').content = descriptions[next.lang]
  applyTheme()
}
if (preference('prism4-lang') === 'en') switchLanguage()
else if (light) applyTheme()
root.addEventListener('click', (event) => {
  const button = event.target.closest('button')
  if (!button) return
  if (button.dataset.action === 'language') {
    switchLanguage()
    preference('prism4-lang', doc.documentElement.lang)
    root.querySelector('[data-action="language"]').focus()
  } else if (button.dataset.action === 'theme') {
    light = !light
    applyTheme()
    preference('prism4-theme', light ? 'light' : 'dark')
  }
})
