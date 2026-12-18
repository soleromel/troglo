import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { pages, render } from '../dist-ssr/entry-server.js'
import { renderPageHead } from './page-head.mjs'
import { renderSitemap } from './sitemap.mjs'

const HEAD_MARKER = '<!--page-head-->'
const ROOT_MARKER = '<div id="root"></div>'
const dist = new URL('../dist/', import.meta.url)

const template = await readFile(new URL('index.html', dist), 'utf8')
for (const marker of [HEAD_MARKER, ROOT_MARKER]) {
  if (!template.includes(marker)) {
    throw new Error(`Marker ${marker} not found in dist/index.html`)
  }
}

for (const page of pages) {
  const directory = new URL(`.${page.path}`, dist)
  // Replacer functions keep "$" sequences of the content literal.
  const html = template
    .replace(HEAD_MARKER, () => renderPageHead(page))
    .replace(ROOT_MARKER, () => `<div id="root">${render(page)}</div>`)

  await mkdir(directory, { recursive: true })
  await writeFile(new URL('index.html', directory), html)
  console.log(`prerendered dist${page.path}index.html`)
}

await writeFile(new URL('sitemap.xml', dist), renderSitemap(pages))
console.log('generated dist/sitemap.xml')
