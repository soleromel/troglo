import { outdoorStairs } from '../../data/access.js'
import { gite } from '../../data/gite.js'

const washRooms = gite.bathrooms + gite.showerRooms

function FamilyConstraints() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-[#4a5d4e] mb-6">À savoir avant de venir</h2>
      <ul className="bg-[#f4ebd8] p-6 md:p-8 rounded-2xl border border-[#e8dac1] space-y-4 text-gray-900 leading-relaxed">
        <li>
          <strong>L'escalier extérieur.</strong>
          {` Il compte ${outdoorStairs}, à monter ou descendre à chaque sortie, avec les bagages le premier jour.`}
          {!gite.access.reducedMobility && ' Le gîte ne convient pas à une personne à mobilité réduite.'}
        </li>
        <li>
          <strong>Les niveaux intérieurs.</strong> Toutes les chambres se trouvent plus bas que la pièce de vie. Pensez-y pour un grand-parent fatigué ou un petit qui se réveille la nuit.
        </li>
        <li>
          <strong>L'échelle de la mezzanine.</strong> Dans la chambre des Moines, on rejoint le couchage du haut par une échelle de meunier. Un filet protège la mezzanine, mais les jeunes enfants ne doivent pas y grimper seuls.
        </li>
        <li>
          <strong>{`${washRooms} pièces d'eau pour ${gite.capacity}.`}</strong>
          {` La salle de bains, avec douche et baignoire, est au niveau du séjour ; la salle d'eau, avec douche et double vasque, est en bas. Au complet, organisez des tours le matin. Les ${gite.toilets} WC limitent l'attente.`}
        </li>
      </ul>
    </section>
  )
}

export default FamilyConstraints
