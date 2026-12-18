import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { notFoundPage, pages, render } from '../dist-ssr/entry-server.js'
import { renderPageHead } from './page-head.mjs'
import { outputFile } from './site.mjs'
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

for (const page of [...pages, notFoundPage]) {
  const file = outputFile(page)
  // Replacer functions keep "$" sequences of the content literal.
  const html = template
    .replace(HEAD_MARKER, () => renderPageHead(page))
    .replace(ROOT_MARKER, () => `<div id="root">${render(page)}</div>`)

  await mkdir(new URL('.', new URL(file, dist)), { recursive: true })
  await writeFile(new URL(file, dist), html)
  console.log(`prerendered dist/${file}`)
}

await writeFile(new URL('sitemap.xml', dist), renderSitemap(pages))
console.log('generated dist/sitemap.xml')
