import { gite } from '../../data/gite.js'

function FamilyIntro() {
  return (
    <section className="mb-16">
      <h1 className="text-3xl md:text-5xl font-bold text-[#4a5d4e] mb-6 leading-tight">
        Un gîte en Anjou pour votre cousinade ou réunion de famille
      </h1>
      <p className="text-lg text-gray-700 leading-relaxed mb-8">
        {`Envie de réunir plusieurs générations sous le même toit ? À ${gite.address.city}, notre maison creusée dans le tuffeau loge jusqu'à ${gite.capacity} parents, enfants et cousins. Elle a du charme, mais aussi des escaliers. Cette page vous aide à vérifier qu'elle convient à chacun.`}
      </p>
      <a href="/" className="font-semibold text-[#4a5d4e] underline underline-offset-4">
        Découvrir le gîte sur la page d'accueil
      </a>
    </section>
  )
}

export default FamilyIntro
