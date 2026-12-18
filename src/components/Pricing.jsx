import { Check } from 'lucide-react'
import { gite } from '../data/gite.js'

const describePrice = ({ price, per }) => {
  if (price === null) return 'En supplément'
  return per ? `${price} € par ${per}` : `${price} €`
}

const CHARGES = [
  ...gite.extras.map((extra) => ({ name: extra.name, value: describePrice(extra) })),
  { name: 'Caution', value: `${gite.deposit} €` },
]

function Pricing() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-[#4a5d4e] mb-6 text-center md:text-left">
        Tarifs
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Prix du séjour</h3>
          <p className="text-gray-700 mb-6">
            Le prix n'est pas fixe, pour un week-end comme pour une semaine.{' '}
            <a href="#reservation" className="font-semibold text-[#4a5d4e] underline underline-offset-4">
              Demandez un devis
            </a>{' '}
            par téléphone, SMS ou email.
          </p>
          <p className="font-semibold text-gray-900 mb-4">Inclus dans le prix</p>
          <ul className="space-y-4 text-gray-700">
            {gite.included.map((item) => (
              <li key={item} className="flex items-start">
                <Check className="mr-2 h-5 w-5 text-green-600 shrink-0" /> {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Suppléments et caution</h3>
          <dl className="space-y-4 text-gray-700">
            {CHARGES.map(({ name, value }) => (
              <div key={name} className="flex justify-between gap-4">
                <dt>{name}</dt>
                <dd className="text-right font-semibold text-gray-900">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export default Pricing
