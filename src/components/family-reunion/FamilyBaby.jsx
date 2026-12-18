import { gite } from '../../data/gite.js'

const equipment = gite.babyEquipment.join(', ').toLowerCase()

function FamilyBaby() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-[#4a5d4e] mb-6">Avec un bébé</h2>
      <p className="text-gray-700 leading-relaxed">
        {`Équipement disponible sur place : ${equipment}. Dites-nous à l'avance si vous en avez besoin, et apportez le reste de votre matériel de puériculture.`}
      </p>
    </section>
  )
}

export default FamilyBaby
