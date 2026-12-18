import { gite } from '../../data/gite.js'
import { findExtra } from '../../data/extras.js'

function FriendsBudget() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-[#4a5d4e] mb-6">Quel budget prévoir ?</h2>
      <div className="space-y-4 text-gray-700 leading-relaxed">
        <p>
          Il n'y a pas de tarif week-end affiché : le montant se décide avec vous, selon votre projet.{' '}
          <a href="#contact" className="font-semibold text-[#4a5d4e] underline underline-offset-4">
            Demandez un devis
          </a>
          , puis ajoutez ces frais avant de partager la note :
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>{`le ménage : ${findExtra('Ménage').price} € pour tout le groupe ;`}</li>
          <li>{`les serviettes de toilette, si vous n'apportez pas les vôtres : ${findExtra('Linge de toilette').price} € par personne ;`}</li>
          <li>le bois pour la cheminée, en supplément.</li>
        </ul>
        <p>
          {`Prévoyez aussi une caution de ${gite.deposit} €. Pour les draps, rien à payer ni à transporter : ils sont fournis et vos lits sont déjà faits quand vous arrivez.`}
        </p>
      </div>
    </section>
  )
}

export default FriendsBudget
