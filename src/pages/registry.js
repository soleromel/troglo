import App from '../App.jsx'
import { gite } from '../data/gite.js'
import NotFound from './NotFound.jsx'

const { name, address, capacity } = gite

export const pages = [
  {
    path: '/',
    Component: App,
    // Menu text; defaults to title.
    label: 'Accueil',
    title: `${name} – Gîte troglodyte à ${address.city}, Anjou Val de Loire`,
    description:
      `Gîte troglodyte creusé dans le tuffeau à ${address.city} (Anjou). Ancienne demeure de moines du 11ème siècle, terrasse vue sur la Loire, jusqu'à ${capacity} personnes. Labellisé Gîtes de France.`,
    // Optional shorter texts for link previews; default to title and description.
    shareTitle: `${name} – Gîte troglodyte à ${address.city}, Anjou`,
    shareDescription:
      `Gîte troglodyte creusé dans le tuffeau à ${address.city} (Anjou). Ancienne demeure de moines du 11ème siècle, terrasse vue sur la Loire, jusqu'à ${capacity} personnes.`,
    lastmod: '2026-12-18',
    indexable: true,
  },
]

// Served by the host for any unknown URL, so it has no path of its own.
export const notFoundPage = {
  Component: NotFound,
  title: `Page introuvable – ${name}`,
  description: "Cette page n'existe pas ou a été déplacée. Retrouvez le gîte depuis l'accueil.",
  indexable: false,
}

export const findPage = (pathname) => {
  const cleanPath = pathname.replace(/\/index\.html$/, '/')
  const path = cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`
  return pages.find((page) => page.path === path) ?? notFoundPage
}
