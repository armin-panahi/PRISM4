// @ts-check
/* global document */
import console from 'node:console'
import process from 'node:process'
import { readFile, writeFile, mkdir, access } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { createServer } from 'vite'
import { chromium } from 'playwright'
import { renderResume } from './resume-template.mjs'

// Vite's server loader otherwise evaluates DEV as true even with production mode.
process.env.NODE_ENV = 'production'

const root = fileURLToPath(new URL('../', import.meta.url))
const server = await createServer({
  root,
  configFile: false,
  mode: 'production',
  appType: 'custom',
  server: { middlewareMode: true },
})
/** @type {typeof import('../src/shared/data/members.ts').members} */
let members
/** @type {typeof import('../src/shared/data/projects.ts').projects} */
let projects
/** @type {typeof import('../src/shared/data/articles.ts').articles} */
let articles
try {
  ;({ members } = await server.ssrLoadModule('/src/shared/data/members.ts'))
  ;({ projects } = await server.ssrLoadModule('/src/shared/data/projects.ts'))
  ;({ articles } = await server.ssrLoadModule('/src/shared/data/articles.ts'))
} finally {
  await server.close()
}

const outputDirectory = path.join(root, 'public/resumes')
const font = (
  await readFile(path.join(root, 'public/fonts/vazirmatn/Vazirmatn-variable.woff2'))
).toString('base64')
const css = await readFile(new URL('./resume.css', import.meta.url), 'utf8')
/** @type {import('playwright').LaunchOptions} */
const launchOptions = { headless: true }
if (process.env.RESUME_BROWSER_CHANNEL) {
  launchOptions.channel = process.env.RESUME_BROWSER_CHANNEL
} else {
  try {
    await access(chromium.executablePath())
  } catch {
    launchOptions.channel = 'chrome'
  }
}
const browser = await chromium.launch(launchOptions)
const outputs = []
try {
  const page = await browser.newPage()
  for (const member of members) {
    if (!member.resumePdf) continue
    const destination = path.resolve(root, 'public', member.resumePdf)
    if (path.dirname(destination) !== outputDirectory || path.extname(destination) !== '.pdf') {
      throw new Error(`Invalid resume output path: ${member.resumePdf}`)
    }
    let portrait
    if (member.avatar) {
      const avatarPath = path.resolve(root, member.avatar.src.replace(/^\//, ''))
      if (!avatarPath.startsWith(path.join(root, 'src/assets') + path.sep)) {
        throw new Error(`Expected a local avatar asset for ${member.id}`)
      }
      portrait = `data:image/webp;base64,${(await readFile(avatarPath)).toString('base64')}`
    }
    await page.setContent(renderResume({ member, projects, articles, font, portrait, css }))
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(Array.from(document.images).map((image) => image.decode()))
    })
    outputs.push({
      destination,
      bytes: await page.pdf({
        format: 'A4',
        printBackground: true,
        preferCSSPageSize: true,
        tagged: true,
      }),
    })
    console.log(
      `Generated ${member.slug}: ${projects.filter((project) => project.memberIds.includes(member.id)).length} projects, ${articles.filter((article) => article.authorId === member.id).length} articles`,
    )
  }
} finally {
  await browser.close()
}
// Render every member successfully before replacing any existing PDFs.
await mkdir(outputDirectory, { recursive: true })
for (const { destination, bytes } of outputs) await writeFile(destination, bytes)
