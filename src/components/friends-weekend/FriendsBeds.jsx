import { gite } from '../../data/gite.js'
import {
  bedrooms,
  countChildBeds,
  countDoubleBeds,
  countSingleBeds,
  livingRooms,
  sumSleeps,
} from '../../data/rooms.js'

const doubleBeds = countDoubleBeds(gite.rooms)
const singleBeds = countSingleBeds(gite.rooms)
const childBeds = countChildBeds(gite.rooms)

const plural = (count, singular, pluralForm) => `${count} ${count > 1 ? pluralForm : singular}`

const listFormat = new Intl.ListFormat('fr')

const describeRoom = (room) => {
  const beds = [
    [countDoubleBeds([room]), 'lit double', 'lits doubles'],
    [countSingleBeds([room]), 'lit simple', 'lits simples'],
    [countChildBeds([room]), 'lit enfant', 'lits enfant'],
  ]
    .filter(([count]) => count > 0)
    .map((bed) => plural(...bed))
  return listFormat.format(beds)
}

function FriendsBeds() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-[#4a5d4e] mb-6">Qui dort où ?</h2>
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <p>
          <strong>
            {`À ${gite.capacity}, il y a ${doubleBeds} lits doubles à partager, ${singleBeds} lits simples et ${plural(childBeds, 'lit enfant', 'lits enfant')}.`}
          </strong>
          {` Autrement dit, ${doubleBeds * 2} personnes dorment à deux et ${singleBeds} ont un lit pour elles seules. Au complet, comptez donc ${gite.capacity - childBeds} adultes et ${plural(childBeds, 'enfant', 'enfants')}, pas ${gite.capacity} adultes. Mieux vaut former les duos avant le départ.`}
        </p>
        <ul className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-3">
          {gite.rooms.map((room) => (
            <li key={room.name}>
              <strong className="text-gray-900">{room.name}</strong>
              {` : ${describeRoom(room)}, pour ${room.sleeps} personnes`}
            </li>
          ))}
        </ul>
        <p>
          {`Les ${bedrooms.length} chambres accueillent ${sumSleeps(bedrooms)} personnes, en comptant le lit enfant. Au-delà, ${sumSleeps(livingRooms)} amis dorment dans le séjour, sur le canapé convertible : réservez-le aux lève-tôt, car la pièce n'a ni volets ni rideaux occultants. Chez les Moines, le lit double est posé au sol de la mezzanine, et l'on y monte par une échelle de meunier.`}
        </p>
      </div>
    </section>
  )
}

export default FriendsBeds
