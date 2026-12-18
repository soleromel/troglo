import App from '../App.jsx'
import { gite } from '../data/gite.js'
import FamilyReunion from './FamilyReunion.jsx'
import FriendsWeekend from './FriendsWeekend.jsx'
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
  {
    path: '/week-end-entre-amis/',
    Component: FriendsWeekend,
    label: 'Week-end entre amis',
    title: `Week-end entre amis près de Saumur – ${name}`,
    description:
      `Grand gîte insolite pour un week-end entre amis près de Saumur : ${capacity} couchages dont un lit enfant, grande table, cheminée, terrasse sur la Loire et règles pour les fêtes.`,
    lastmod: '2026-12-18',
    indexable: true,
  },
  {
    path: '/reunion-de-famille/',
    Component: FamilyReunion,
    label: 'Réunion de famille',
    title: `Gîte pour cousinade et réunion de famille en Anjou – ${name}`,
    description:
      `Une cousinade ou une réunion de famille en Anjou, jusqu'à ${capacity} personnes : répartition des chambres, escaliers à connaître, repas et sorties pour tous les âges.`,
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
