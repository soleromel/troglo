import { distanceTo, formatDistance } from '../../data/access.js'
import { gite } from '../../data/gite.js'

const { parking } = gite
const churchParking = parking.others.find(({ meters }) => meters !== null)

function FriendsActivities() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-[#4a5d4e] mb-6">Que faire sans reprendre la voiture ?</h2>
      <ul className="mb-4 space-y-4 text-gray-700 leading-relaxed">
        <li>
          <strong className="text-gray-900">Le caveau du château de Parnay</strong>
          {` est à ${distanceTo('Caveau du château de Parnay')}. Vérifiez ses horaires avant d'y aller en groupe.`}
        </li>
        <li>
          <strong className="text-gray-900">Les bords de Loire</strong>
          {` sont à ${distanceTo('Bords de Loire')}, pour une balade après le déjeuner.`}
        </li>
        <li>
          <strong className="text-gray-900">La Loire à Vélo</strong>
          {` se rejoint depuis le gîte. Saumur est à ${distanceTo('Saumur')}.`}
        </li>
        <li>
          <strong className="text-gray-900">Pour manger</strong>
          {`, comptez ${distanceTo('Boulangerie')} jusqu'à la boulangerie et ${distanceTo('Restaurant')} jusqu'au restaurant.`}
        </li>
      </ul>
      <p className="text-gray-700 leading-relaxed">
        {`Pour venir, pensez au covoiturage : ${parking.reservedSpaces} places vous sont réservées. Les autres voitures se garent au bord de la route ou au parking public de l'église, à ${formatDistance(churchParking.meters)}.`}
      </p>
    </section>
  )
}

export default FriendsActivities
