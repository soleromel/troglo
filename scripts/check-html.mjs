import { readFile } from 'node:fs/promises'
import { notFoundPage, pages } from '../dist-ssr/entry-server.js'
import { gite } from '../src/data/gite.js'
import { SITE_URL, outputFile } from './site.mjs'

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

const beds = gite.rooms.reduce((total, room) => total + room.sleeps, 0)
if (beds !== gite.capacity) {
  errors.push(`src/data/gite.js: rooms sleep ${beds}, but capacity is ${gite.capacity}`)
}

for (const { path, lastmod } of pages) {
  if (!/^\/([a-z0-9-]+\/)*$/.test(path)) {
    errors.push(`${path}: path must be lowercase, start and end with "/"`)
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(lastmod)) {
    errors.push(`${path}: lastmod must be YYYY-MM-DD, found ${lastmod}`)
  }
}

const allPages = [...pages, notFoundPage]
for (const page of allPages) {
  const file = `dist/${outputFile(page)}`
  const html = await readFile(new URL(outputFile(page), dist), 'utf8')

  if (!/<div id="root">(?!\s*<\/div>)/.test(html)) {
    errors.push(`${file}: #root is missing or empty`)
  }

  const h1Count = html.match(/<h1[\s>]/g)?.length ?? 0
  if (h1Count !== 1) {
    errors.push(`${file}: expected 1 <h1>, found ${h1Count}`)
  }

  const headings = capture(html, /<h([1-6])[\s>]/g).map(Number)
  headings.forEach((level, index) => {
    const previous = headings[index - 1] ?? 0
    if (level > previous + 1) {
      errors.push(`${file}: <h${level}> follows ${previous ? `<h${previous}>` : 'no heading'}`)
    }
  })

  checkUnique('title', capture(html, /<title>([^<]*)<\/title>/g), file)
  checkUnique('description', capture(html, /<meta name="description" content="([^"]*)"/g), file)

  const canonicals = capture(html, /<link rel="canonical" href="([^"]*)"/g)
  const expected = page.path ? [`${SITE_URL}${page.path}`] : []
  if (canonicals.join() !== expected.join()) {
    errors.push(`${file}: expected canonical [${expected}], found [${canonicals}]`)
  }

  const jsonLd = capture(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)
  const expectedJsonLd = page.path === '/' ? 1 : 0
  if (jsonLd.length !== expectedJsonLd) {
    errors.push(`${file}: expected ${expectedJsonLd} JSON-LD block(s), found ${jsonLd.length}`)
  }
  for (const block of jsonLd) {
    try {
      JSON.parse(block)
    } catch (error) {
      errors.push(`${file}: invalid JSON-LD, ${error.message}`)
    }
  }

  const isNoindex = /<meta name="robots" content="noindex"/.test(html)
  if (isNoindex === page.indexable) {
    errors.push(`${file}: noindex must be set only on non-indexable pages`)
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log(`checked ${allPages.length} page(s)`)
