import { readFile } from 'node:fs/promises'
import { pages } from '../dist-ssr/entry-server.js'

const dist = new URL('../dist/', import.meta.url)
const errors = []

for (const { path } of pages) {
  const file = `dist${path}index.html`
  const html = await readFile(new URL(`.${path}index.html`, dist), 'utf8')

  if (!/<div id="root">(?!\s*<\/div>)/.test(html)) {
    errors.push(`${file}: #root is missing or empty`)
  }

  const h1Count = html.match(/<h1[\s>]/g)?.length ?? 0
  if (h1Count !== 1) {
    errors.push(`${file}: expected 1 <h1>, found ${h1Count}`)
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`checked ${pages.length} page(s)`)
