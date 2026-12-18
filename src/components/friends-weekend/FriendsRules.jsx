import { gite } from '../../data/gite.js'

const { allowed } = gite.parties
const occasions = `${allowed.slice(0, -1).join(', ')} et ${allowed.at(-1)}`

function FriendsRules() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-[#4a5d4e] mb-6">Fêtes et bruit : les règles</h2>
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <p>
          <strong>{`${occasions} sont les bienvenus`}</strong>, à deux conditions :
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>la tranquillité des voisins est respectée, sur la terrasse comme à l'intérieur ;</li>
          <li>{`le groupe ne dépasse pas ${gite.capacity} personnes.`}</li>
        </ul>
        <p>
          Dites-nous dès le premier message ce que vous fêtez.
          {!gite.petsAllowed && ' Vos animaux, eux, devront rester à la maison : le gîte ne les accepte pas.'}
        </p>
      </div>
    </section>
  )
}

export default FriendsRules
