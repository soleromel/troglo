import { Mail, Phone } from 'lucide-react'
import { gite } from '../../data/gite.js'

function FriendsContact() {
  return (
    <section id="contact" className="scroll-mt-8 bg-[#f4ebd8] p-8 md:p-12 rounded-3xl text-center border border-[#e8dac1]">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Parlez-nous de votre week-end</h2>
      <p className="text-gray-700 mb-8 max-w-xl mx-auto">
        Indiquez vos dates, le nombre d'amis et l'occasion s'il y en a une. Le SMS est le moyen le plus simple de nous joindre.
      </p>
      <div className="flex flex-col md:flex-row justify-center gap-6 items-center">
        <a href={`tel:${gite.phone.international}`} className="flex items-center bg-[#4a5d4e] text-white px-6 py-3 rounded-full hover:bg-[#38473b] transition font-semibold w-full md:w-auto justify-center">
          <Phone aria-hidden="true" className="mr-2 h-5 w-5" />
          {gite.phone.display}
        </a>
        <a href={`mailto:${gite.email}`} className="flex items-center bg-white text-[#4a5d4e] px-6 py-3 rounded-full hover:bg-gray-50 transition border border-[#4a5d4e] font-semibold w-full md:w-auto justify-center">
          <Mail aria-hidden="true" className="mr-2 h-5 w-5" />
          Écrire un email
        </a>
      </div>
    </section>
  )
}

export default FriendsContact
