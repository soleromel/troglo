import App from '../App.jsx'
import NotFound from './NotFound.jsx'

export const pages = [
  {
    path: '/',
    Component: App,
    // Menu text; defaults to title.
    label: 'Accueil',
    title: 'La Troglo à plumes – Gîte troglodyte à Parnay, Anjou Val de Loire',
    description:
      "Gîte troglodyte creusé dans le tuffeau à Parnay (Anjou). Ancienne demeure de moines du 11ème siècle, terrasse vue sur la Loire, jusqu'à 14 personnes. Labellisé Gîtes de France.",
    // Optional shorter texts for link previews; default to title and description.
    shareTitle: 'La Troglo à plumes – Gîte troglodyte à Parnay, Anjou',
    shareDescription:
      "Gîte troglodyte creusé dans le tuffeau à Parnay (Anjou). Ancienne demeure de moines du 11ème siècle, terrasse vue sur la Loire, jusqu'à 14 personnes.",
    lastmod: '2026-05-22',
    indexable: true,
  },
]

// Served by the host for any unknown URL, so it has no path of its own.
export const notFoundPage = {
  Component: NotFound,
  title: 'Page introuvable – La Troglo à plumes',
  description: "Cette page n'existe pas ou a été déplacée. Retrouvez le gîte depuis l'accueil.",
  indexable: false,
}

export const findPage = (pathname) => {
  const cleanPath = pathname.replace(/\/index\.html$/, '/')
  const path = cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`
  return pages.find((page) => page.path === path) ?? notFoundPage
}
