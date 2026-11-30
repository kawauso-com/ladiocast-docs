// Copies the help book of Ladiocast into the guide of this site.
//
//   npm run sync-help -- <app-repo> <ref>
//
// The pages are read from Help/<lang>.lproj/*.md at <ref> (a release tag, such as 1.2.1) of the app repository, through
// git, so what is checked out there does not matter. They are written to guide/ and ja/guide/, the libraries page to
// licenses.md and ja/licenses.md, and the images of Help/shared/ to public/images/. guide/usage.md is written by hand
// and left as it is. A page no longer in the help book is removed from the guide.
//
// The help book is pandoc markdown, which VitePress mostly reads as it is; what differs is changed here:
// - the title, which pandoc puts in an h1 from the front matter, becomes an h1 in the page
// - ::: note, which VitePress does not know, becomes ::: info with a label of the language
// - links to other pages (x.html) become x.md, which VitePress checks and turns into clean URLs
// - links to this site become site-relative, and the paragraph of the index pointing to this site is dropped
// - ../shared/ becomes /images/
//
// Node runs this file as it is, by stripping the types, so it must keep to the syntax that can be stripped (no enum,
// namespace or parameter property).

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'

interface Language {
  guide: string
  licenses: string
  base: string
  indexTitle: string
  noteLabel: string
}

interface FrontMatter {
  title: string
  description?: string
}

const siteRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const siteURL = 'https://ladiocast-docs.kawauso.com'

const languages: Record<string, Language> = {
  en: { guide: 'guide', licenses: 'licenses.md', base: '/', indexTitle: 'What is Ladiocast?', noteLabel: 'Note' },
  ja: { guide: 'ja/guide', licenses: 'ja/licenses.md', base: '/ja/', indexTitle: 'Ladiocastとは', noteLabel: 'メモ' },
}
// the pages the sidebar in .vitepress/config.ts lists, besides libraries (under Reference as licenses)
const expectedPages = ['index', 'mixer', 'streamers', 'icecast-shoutcast', 'rtmp', 'loopback', 'configurations', 'preferences', 'applescript', 'troubleshooting', 'libraries']
const handWritten = ['usage.md']
const knownContainers = ['info', 'tip', 'warning', 'danger', 'details']

const [appRepo, ref] = process.argv.slice(2)
if (!appRepo || !ref) {
  console.error('usage: npm run sync-help -- <app-repo> <ref>')
  process.exit(2)
}

// The sidebar must list the synced pages, and guide/usage.md must point to them, before anything is written: without
// them, the pages would be unlisted and the old usage page would link to anchors gone, which the build does not check
const config = fs.readFileSync(path.join(siteRoot, '.vitepress/config.ts'), 'utf-8')
const unlisted = Object.values(languages).flatMap((language) => expectedPages
  .filter((page) => page !== 'index' && page !== 'libraries')
  .map((page) => `/${language.guide}/${page}`)
  .filter((link) => !config.includes(`'${link}'`)))
if (unlisted.length > 0) {
  console.error(`error: the sidebar in .vitepress/config.ts does not list ${unlisted.join(', ')}: apply switch-to-help.patch first`)
  process.exit(1)
}

function git(args: string[]): Buffer {
  return execFileSync('git', ['-C', appRepo, ...args], { maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'pipe'] })
}

function fail(message: string): never {
  console.error(`error: ${message}`)
  process.exit(1)
}

// runs action, and fails with message if it throws
function orFail<T>(action: () => T, message: string): T {
  try {
    return action()
  } catch {
    return fail(message)
  }
}

const commit = orFail(() => git(['rev-parse', '--short', `${ref}^{commit}`]).toString().trim(), `${ref} is not a commit of ${appRepo}`)

function list(dir: string): string[] {
  return git(['ls-tree', '--name-only', `${commit}:${dir}`]).toString().split('\n').filter((name) => name.length > 0)
}

const helpEntries = orFail(() => list('Help'), `${ref} has no Help/ (the help book starts with 1.2.1)`)

const warnings: string[] = []

function convert(source: string, language: Language, lang: string, name: string, file: string): string {
  const { data, content } = matter(source)
  const title: unknown = name === 'index' ? language.indexTitle : data.title
  if (typeof title !== 'string' || title.length === 0) {
    fail(`${file} has no title`)
  }
  let body = content.trim()

  if (name === 'index') {
    const rootLink = new RegExp(`\\]\\(${siteURL.replace(/[.]/g, '\\.')}${language.base}\\)`)
    const paragraphs = body.split(/\n{2,}/)
    const kept = paragraphs.filter((paragraph) => !rootLink.test(paragraph))
    if (kept.length === paragraphs.length) {
      warnings.push(`${file}: no paragraph linking to ${siteURL}${language.base} to drop`)
    }
    body = kept.join('\n\n')
  }

  body = body.replaceAll('](../shared/', '](/images/')
  body = body.replace(/\]\(([a-z0-9-]+)\.html(#[^)\s]*)?\)/g, (_match: string, page: string, hash: string = '') =>
    page === 'libraries' ? `](${language.base}licenses${hash})` : `](./${page}.md${hash})`)
  body = body.replaceAll(`](${siteURL}/`, '](/')
  body = body.replace(/^::: note$/gm, `::: info ${language.noteLabel}`)

  for (const [, kind] of body.matchAll(/^:::+ *([^\s:]+)/gm)) {
    if (!knownContainers.includes(kind)) {
      warnings.push(`${file}: ::: ${kind} is not a container VitePress knows`)
    }
  }
  for (const [link] of body.matchAll(/\]\((?!\.\/|\/|#|https?:|mailto:)[^)]*\)/g)) {
    warnings.push(`${file}: link left as it is: ${link}`)
  }

  const front: FrontMatter = { title }
  if (data.description) {
    front.description = data.description
  }
  const note = `<!-- Generated by scripts/sync-help.ts from Help/${lang}.lproj/${name}.md at ${ref} (${commit}) of the app repository: edit it there, and sync again -->`
  return matter.stringify(`\n${note}\n\n# ${title}\n\n${body}\n`, front)
}

for (const [lang, language] of Object.entries(languages)) {
  const dir = `Help/${lang}.lproj`
  if (!helpEntries.includes(`${lang}.lproj`)) {
    fail(`${ref} has no ${dir}/`)
  }
  const pages = list(dir).filter((file) => file.endsWith('.md')).map((file) => file.slice(0, -3))
  const missing = expectedPages.filter((page) => !pages.includes(page))
  const added = pages.filter((page) => !expectedPages.includes(page))
  if (missing.length > 0) {
    warnings.push(`${dir}: no ${missing.join(', ')}: check the sidebar in .vitepress/config.ts`)
  }
  if (added.length > 0) {
    warnings.push(`${dir}: new ${added.join(', ')}: add to the sidebar in .vitepress/config.ts`)
  }

  const guideDir = path.join(siteRoot, language.guide)
  fs.mkdirSync(guideDir, { recursive: true })
  const written: string[] = []
  for (const page of pages) {
    const source = git(['show', `${commit}:${dir}/${page}.md`]).toString()
    const output = page === 'libraries' ? language.licenses : `${language.guide}/${page}.md`
    fs.writeFileSync(path.join(siteRoot, output), convert(source, language, lang, page, `${dir}/${page}.md`))
    written.push(output)
  }
  for (const file of fs.readdirSync(guideDir)) {
    const output = `${language.guide}/${file}`
    if (file.endsWith('.md') && !handWritten.includes(file) && !written.includes(output)) {
      fs.rmSync(path.join(guideDir, file))
      console.log(`removed ${output}`)
    }
  }
  console.log(`${lang}: ${written.join(', ')}`)
}

const imagesDir = path.join(siteRoot, 'public/images')
for (const file of list('Help/shared').filter((name) => /\.(png|jpe?g|gif|svg)$/i.test(name))) {
  fs.writeFileSync(path.join(imagesDir, file), git(['show', `${commit}:Help/shared/${file}`]))
  console.log(`image: public/images/${file}`)
}

for (const warning of warnings) {
  console.warn(`warning: ${warning}`)
}
console.log(`synced from ${ref} (${commit})`)
