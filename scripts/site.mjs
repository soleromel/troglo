export const SITE_URL = 'https://trogloaplumes.fr'

// The 404 page has no path: the host expects it at the root of the site.
export const outputFile = ({ path }) => (path ? `${path.slice(1)}index.html` : '404.html')
