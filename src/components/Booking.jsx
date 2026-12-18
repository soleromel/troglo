import { CalendarDays, Mail, Phone } from 'lucide-react'
import { gite } from '../data/gite.js'

function Booking() {
  return (
    <section id="reservation" className="scroll-mt-8 bg-[#f4ebd8] p-8 md:p-12 rounded-3xl text-center max-w-3xl mx-auto border border-[#e8dac1]">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Réservez votre séjour</h2>
      <p className="text-gray-700 mb-8 max-w-xl mx-auto">
        Aurore se fera un plaisir de partager l'histoire du lieu et de vous accompagner sans frais dans la préparation de votre séjour.
      </p>

      <div className="flex flex-col md:flex-row justify-center gap-6 items-center">
        <a href={`tel:${gite.phone.international}`} className="flex items-center bg-[#4a5d4e] text-white px-6 py-3 rounded-full hover:bg-[#38473b] transition font-semibold w-full md:w-auto justify-center">
          <Phone className="mr-2 h-5 w-5" />
          {gite.phone.display}
        </a>
        <a href={`mailto:${gite.email}`} className="flex items-center bg-white text-[#4a5d4e] px-6 py-3 rounded-full hover:bg-gray-50 transition border border-[#4a5d4e] font-semibold w-full md:w-auto justify-center">
          <Mail className="mr-2 h-5 w-5" />
          Email
        </a>
      </div>
      <p className="mt-4 text-sm text-gray-500 font-medium">* Privilégiez un contact par SMS</p>
      <p className="mt-6 text-gray-700">
        Les horaires d'arrivée et de départ sont à convenir par téléphone.
      </p>
      <a href={gite.availabilityUrl} className="mt-4 inline-flex items-center font-semibold text-[#4a5d4e] underline underline-offset-4">
        <CalendarDays className="mr-2 h-5 w-5 shrink-0" />
        Voir les disponibilités sur Gîtes de France
      </a>
    </section>
  )
}

export default Booking
