import { gite } from '../../data/gite.js'

function FriendsLiving() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-[#4a5d4e] mb-6">La vie à plusieurs</h2>
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <p>
          {`Dans le séjour, la table compte ${gite.diningSeats} places. Jusqu'à ${gite.diningSeats}, tout le monde mange en même temps ; à ${gite.capacity}, la table ne suffit plus pour tous. La cuisine est équipée pour préparer les repas sur place, et le lave-vaisselle évite les débats de fin de soirée.`}
        </p>
        <p>
          Aux beaux jours, la cuisine et le séjour ouvrent sur la terrasse, au-dessus de la vallée de la Loire. Le barbecue et le salon de jardin vous y attendent pour l'apéritif ou les grillades. Quand il fait plus frais, on se retrouve devant la grande cheminée ouverte, avec les jeux et les livres du gîte.
        </p>
      </div>
    </section>
  )
}

export default FriendsLiving
