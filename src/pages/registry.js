import App from '../App.jsx'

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

export const findPage = (pathname) => {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`
  return pages.find((page) => page.path === path) ?? pages[0]
}
