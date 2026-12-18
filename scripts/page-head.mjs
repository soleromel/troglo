import { gite } from '../src/data/gite.js'
import { renderJsonLd } from './json-ld.mjs'
import { SHARE_IMAGE, SITE_URL } from './site.mjs'

const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }
const escapeHtml = (text) => text.replace(/[&<>"]/g, (char) => ENTITIES[char])

const meta = (key, name, content) => `<meta ${key}="${name}" content="${escapeHtml(content)}" />`

export const renderPageHead = (page) => {
  const { title, description, shareTitle = title, shareDescription = description } = page
  // The 404 page answers for any unknown URL, so it has no URL to declare.
  const url = page.path && `${SITE_URL}${page.path}`

  return [
    `<title>${escapeHtml(title)}</title>`,
    meta('name', 'description', description),
    meta('name', 'robots', page.indexable ? 'index, follow' : 'noindex'),
    url && `<link rel="canonical" href="${escapeHtml(url)}" />`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:locale', 'fr_FR'),
    meta('property', 'og:site_name', gite.name),
    meta('property', 'og:title', shareTitle),
    meta('property', 'og:description', shareDescription),
    url && meta('property', 'og:url', url),
    meta('property', 'og:image', SHARE_IMAGE),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', shareTitle),
    meta('name', 'twitter:description', shareDescription),
    meta('name', 'twitter:image', SHARE_IMAGE),
    page.path === '/' && renderJsonLd(),
  ]
    .filter(Boolean)
    .join('\n    ')
}
