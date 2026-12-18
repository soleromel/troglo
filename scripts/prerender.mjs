import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { pages, render } from '../dist-ssr/entry-server.js'

const ROOT_MARKER = '<div id="root"></div>'
const dist = new URL('../dist/', import.meta.url)

const template = await readFile(new URL('index.html', dist), 'utf8')
if (!template.includes(ROOT_MARKER)) {
  throw new Error(`Marker ${ROOT_MARKER} not found in dist/index.html`)
}

for (const page of pages) {
  const directory = new URL(`.${page.path}`, dist)
  // A replacer function keeps "$" sequences of the content literal.
  const html = template.replace(ROOT_MARKER, () => `<div id="root">${render(page)}</div>`)

  await mkdir(directory, { recursive: true })
  await writeFile(new URL('index.html', directory), html)
  console.log(`prerendered dist${page.path}index.html`)
}
