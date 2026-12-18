import { countSingleBeds, findRoom } from '../../data/rooms.js'

const livingRoom = findRoom('Séjour')
const bakerRoom = findRoom('Chambre du Boulanger')
const edenRoom = findRoom("Chambre Jardin d'Eden")
const monksRoom = findRoom('Chambre des Moines')

const SUGGESTIONS = [
  {
    who: 'Les grands-parents',
    room: bakerRoom,
    why: "Un demi-niveau seulement la sépare du séjour. À côté du grand lit, un lit simple peut recevoir l'un des petits-enfants.",
  },
  {
    who: 'Un couple et ses deux enfants',
    room: edenRoom,
    why: 'Un niveau sous le séjour, les parents ont un grand lit. Les enfants se partagent un lit simple et un lit enfant.',
  },
  {
    who: 'Les cousins',
    room: monksRoom,
    why: `Au même niveau que le Jardin d'Eden, elle réunit ${countSingleBeds([monksRoom])} lits simples. Le couchage double de la mezzanine convient à des adultes ou à de grands adolescents à l'aise sur une échelle.`,
  },
  {
    who: 'Un autre couple',
    room: livingRoom,
    why: "Le canapé se déplie pour la nuit. La lumière entre dès le matin, faute de volets, et c'est là que la famille prendra son petit déjeuner.",
  },
]

function FamilyBeds() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-[#4a5d4e] mb-6">Une place pour chaque génération</h2>
      <p className="mb-4 text-gray-700 leading-relaxed">
        Voici une répartition possible, à adapter selon les âges et le sommeil de chacun :
      </p>
      <dl className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-6">
        {SUGGESTIONS.map(({ who, room, why }) => (
          <div key={room.name}>
            <dt className="font-bold text-gray-900">{who}</dt>
            <dd className="text-gray-700 leading-relaxed">
              <span className="block font-semibold text-[#4a5d4e]">
                {`${room.name}, ${room.sleeps} personnes`}
              </span>
              {why}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default FamilyBeds
