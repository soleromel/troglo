import { distanceTo } from '../../data/access.js'
import { gite } from '../../data/gite.js'

function FriendsIntro() {
  return (
    <section className="mb-16">
      <h1 className="text-3xl md:text-5xl font-bold text-[#4a5d4e] mb-6 leading-tight">
        Un grand gîte insolite pour un week-end entre amis près de Saumur
      </h1>
      <p className="text-lg text-gray-700 leading-relaxed mb-8">
        {`Dormir sous la roche, se retrouver devant la cheminée et voir la Loire depuis la terrasse : ${gite.name} reçoit les groupes de ${gite.minGuests} à ${gite.capacity} personnes à ${gite.address.city}, à ${distanceTo('Saumur')} de Saumur. Voici de quoi organiser votre séjour à plusieurs, des lits au budget.`}
      </p>
      <div className="flex flex-wrap items-center gap-6">
        <a
          href="#contact"
          className="inline-block bg-[#4a5d4e] text-white px-6 py-3 rounded-full hover:bg-[#38473b] transition font-semibold"
        >
          Demander un devis
        </a>
        <a href="/" className="font-semibold text-[#4a5d4e] underline underline-offset-4">
          Voir la présentation du gîte
        </a>
      </div>
    </section>
  )
}

export default FriendsIntro
