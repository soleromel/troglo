import { MapPin, TriangleAlert } from 'lucide-react'
import { formatDistance, outdoorStairs } from '../data/access.js'
import { gite } from '../data/gite.js'

const { address, geo, parking } = gite
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${geo.latitude},${geo.longitude}`

function Access() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-[#4a5d4e] mb-6 text-center md:text-left">
        Accès
      </h2>
      <div className="mb-8 flex items-start bg-[#f4ebd8] p-6 rounded-2xl border border-[#e8dac1] text-gray-900">
        <TriangleAlert className="mr-3 h-6 w-6 shrink-0" />
        <p>
          <strong>{`On accède au gîte par un escalier extérieur d'${outdoorStairs}.`}</strong>
          {!gite.access.reducedMobility && " Il n'est pas accessible aux personnes à mobilité réduite."}
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-gray-700">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Adresse et stationnement</h3>
          <address className="not-italic mb-4">
            {address.street}
            <br />
            {`${address.postalCode} ${address.city}`}
          </address>
          <a href={directionsUrl} className="inline-flex items-center mb-6 font-semibold text-[#4a5d4e] underline underline-offset-4">
            <MapPin className="mr-2 h-5 w-5 shrink-0" />
            Itinéraire sur Google Maps
          </a>
          <ul className="space-y-4">
            <li>
              {`${parking.reservedSpaces} places réservées aux locataires. ${parking.reservedLocation}.`}
            </li>
            {parking.others.map(({ name, meters }) => (
              <li key={name}>{meters === null ? name : `${name}, à ${formatDistance(meters)}`}</li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Distances</h3>
          <dl className="space-y-4 text-gray-700">
            {gite.distances.map(({ name, meters }) => (
              <div key={name} className="flex justify-between gap-4">
                <dt>{name}</dt>
                <dd className="shrink-0 font-semibold text-gray-900">{formatDistance(meters)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export default Access
