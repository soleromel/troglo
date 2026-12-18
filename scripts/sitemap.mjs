import { SITE_URL } from './site.mjs'

const renderUrl = ({ path, lastmod }) => `  <url>
    <loc>${SITE_URL}${path}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`

export const renderSitemap = (pages) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter((page) => page.indexable).map(renderUrl).join('\n')}
</urlset>
`
