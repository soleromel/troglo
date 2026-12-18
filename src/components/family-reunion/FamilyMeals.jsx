import { distanceTo } from '../../data/access.js'
import { gite } from '../../data/gite.js'

function FamilyMeals() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-[#4a5d4e] mb-6">Les repas de famille</h2>
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <p>
          {`La table du séjour réunit petits et grands jusqu'à ${gite.diningSeats} convives. Si vous venez à ${gite.capacity}, tout le monde n'y tient pas : pensez à un coin repas à part pour les enfants. Les cuisiniers de la famille disposent d'une cuisine équipée, avec lave-vaisselle, et la boulangerie est à ${distanceTo('Boulangerie')} pour le pain du matin.`}
        </p>
        <p>
          S'il fait beau, déjeunez dehors autour du barbecue, face à la Loire. Gardez un œil sur les plus jeunes : la terrasse domine la vallée. En hiver, même vigilance près de la cheminée du séjour, dont le foyer est ouvert.
        </p>
      </div>
    </section>
  )
}

export default FamilyMeals
