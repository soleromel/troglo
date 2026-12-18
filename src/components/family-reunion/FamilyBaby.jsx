import { gite } from '../../data/gite.js'

const equipment = gite.babyEquipment.join(', ').toLowerCase()

function FamilyBaby() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-[#4a5d4e] mb-6">Avec un bébé</h2>
      <p className="text-gray-700 leading-relaxed">
        {`Équipement disponible sur place : ${equipment}. Il ne compte pas dans les ${gite.capacity} couchages, contrairement au lit enfant installé dans la chambre Jardin d'Eden. Dites-nous à l'avance si vous avez besoin du lit pliant, et apportez le reste de votre matériel de puériculture.`}
      </p>
    </section>
  )
}

export default FamilyBaby
