import { gite } from '../data/gite.js'
import { bedrooms } from '../data/rooms.js'
import { distanceTo } from '../data/access.js'

const FACTS = [
  { label: 'Capacité', value: `${gite.capacity} personnes` },
  { label: 'Chambres', value: `${bedrooms.length} chambres` },
  { label: 'Surface', value: `${gite.surface} m²` },
  {
    label: 'Prix du séjour',
    value: 'Sur devis',
    detail: 'par téléphone, SMS ou email',
    href: '#reservation',
  },
  {
    label: 'Commune',
    value: gite.address.city,
    detail: `à ${distanceTo('Saumur')} de Saumur`,
  },
]

function Essentials() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-[#4a5d4e] mb-6 text-center md:text-left">
        L'essentiel
      </h2>
      <dl className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {FACTS.map(({ label, value, detail, href }) => (
          <div key={label}>
            <dt className="text-sm text-gray-600">{label}</dt>
            <dd>
              <span className="block text-xl font-bold text-gray-900">
                {href ? <a href={href} className="underline underline-offset-4">{value}</a> : value}
              </span>
              {detail && <span className="block text-sm text-gray-700">{detail}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default Essentials
