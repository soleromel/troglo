import { readFile } from 'node:fs/promises'
import { pages } from '../dist-ssr/entry-server.js'
import { SITE_URL } from './site.mjs'

const dist = new URL('../dist/', import.meta.url)
const errors = []
const seen = { title: new Map(), description: new Map() }

const capture = (html, pattern) => [...html.matchAll(pattern)].map((match) => match[1])

const checkUnique = (name, values, file) => {
  if (values.length !== 1 || values[0].trim() === '') {
    errors.push(`${file}: expected 1 non-empty ${name}, found ${values.length}`)
    return
  }
  const [value] = values
  if (seen[name].has(value)) {
    errors.push(`${file}: same ${name} as ${seen[name].get(value)}`)
  } else {
    seen[name].set(value, file)
  }
}

for (const { path, lastmod } of pages) {
  if (!/^\/([a-z0-9-]+\/)*$/.test(path)) {
    errors.push(`${path}: path must be lowercase, start and end with "/"`)
    continue
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(lastmod)) {
    errors.push(`${path}: lastmod must be YYYY-MM-DD, found ${lastmod}`)
  }

  const file = `dist${path}index.html`
  const html = await readFile(new URL(`.${path}index.html`, dist), 'utf8')

  if (!/<div id="root">(?!\s*<\/div>)/.test(html)) {
    errors.push(`${file}: #root is missing or empty`)
  }

  const h1Count = html.match(/<h1[\s>]/g)?.length ?? 0
  if (h1Count !== 1) {
    errors.push(`${file}: expected 1 <h1>, found ${h1Count}`)
  }

  checkUnique('title', capture(html, /<title>([^<]*)<\/title>/g), file)
  checkUnique('description', capture(html, /<meta name="description" content="([^"]*)"/g), file)

  const canonicals = capture(html, /<link rel="canonical" href="([^"]*)"/g)
  const expected = `${SITE_URL}${path}`
  if (canonicals.length !== 1 || canonicals[0] !== expected) {
    errors.push(`${file}: expected 1 canonical ${expected}, found [${canonicals.join(', ')}]`)
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`checked ${pages.length} page(s)`)
