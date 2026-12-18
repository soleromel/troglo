import { findExtra } from '../../data/extras.js'
import { gite } from '../../data/gite.js'

function FamilyBudget() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-[#4a5d4e] mb-6">Le prix d'une semaine en famille</h2>
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <p>
          Le prix du séjour se convient par téléphone, car il n'y a pas de tarif fixe à la semaine.{' '}
          <a href="#contact" className="font-semibold text-[#4a5d4e] underline underline-offset-4">
            Contactez-nous pour un devis
          </a>
          .
        </p>
        <p>
          {`Trois montants sont déjà connus : ${findExtra('Ménage').price} € de ménage, ${findExtra('Linge de toilette').price} € par personne si vous souhaitez le linge de toilette, et ${gite.deposit} € de caution. Le bois de cheminée est aussi en supplément. Les draps sont compris.`}
        </p>
      </div>
    </section>
  )
}

export default FamilyBudget
