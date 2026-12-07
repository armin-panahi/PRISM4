import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'

const controls = await readFile('dist/blog-controls.js', 'utf8')
for (const file of ['dist/blog/index.html', 'dist/blog/reading-lighthouse/index.html']) {
  test('static controls and reload: ' + file, async () => {
    const html = await readFile(file, 'utf8')
    const open = () =>
      new JSDOM(html, { url: 'https://preview.example/', runScripts: 'outside-only' })
    const first = open()
    const { document, localStorage } = first.window
    const meta = () => document.querySelector('meta[name="description"]').content
    const english = document.querySelector('#other-language').content
    const heading = english.querySelector('h1')
    const expectedTitle = heading.dataset.documentTitle || heading.textContent
    const expectedDescription = english.querySelector('meta[name="description"]').content
    const originalTitle = document.title
    const originalDescription = meta()
    first.window.eval(controls)
    document.querySelector('[data-action="language"]').click()
    assert.equal(document.documentElement.dir, 'ltr')
    assert.equal(document.title, expectedTitle)
    assert.equal(meta(), expectedDescription)
    document.querySelector('[data-action="language"]').click()
    assert.equal(document.title, originalTitle)
    assert.equal(meta(), originalDescription)
    document.querySelector('[data-action="language"]').click()
    document.querySelector('[data-action="theme"]').click()
    const reload = open()
    for (const key of ['prism4-lang', 'prism4-theme'])
      reload.window.localStorage.setItem(key, localStorage.getItem(key))
    reload.window.eval(controls)
    assert.equal(reload.window.document.documentElement.lang, 'en')
    assert.equal(reload.window.document.querySelector('#blog-top').dataset.theme, 'light')
    first.window.close()
    reload.window.close()
  })
}
