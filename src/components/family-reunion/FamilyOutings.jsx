import { distanceTo } from '../../data/access.js'

const OUTINGS = [
  {
    place: 'Bords de Loire',
    idea: "La sortie la plus simple, à pied, quand les enfants ont besoin de prendre l'air.",
  },
  {
    place: 'Saumur',
    idea: 'Une demi-journée en ville, en voiture, ou à vélo pour les plus sportifs par la Loire à Vélo.',
  },
  {
    place: 'Bioparc',
    idea: 'Une journée entière avec les animaux, qui plaît aux petits comme aux grands.',
  },
]

function FamilyOutings() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-[#4a5d4e] mb-6">Des sorties pour tous les âges</h2>
      <ul className="space-y-4 text-gray-700 leading-relaxed">
        {OUTINGS.map(({ place, idea }) => (
          <li key={place}>
            <strong className="text-gray-900">{`${place}, à ${distanceTo(place)}.`}</strong>
            {` ${idea}`}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default FamilyOutings
