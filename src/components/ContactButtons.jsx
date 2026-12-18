import { Mail, Phone } from 'lucide-react'
import { gite } from '../data/gite.js'

function ContactButtons({ emailLabel }) {
  return (
    <div className="flex flex-col md:flex-row justify-center gap-6 items-center">
      <a href={`tel:${gite.phone.international}`} className="flex items-center bg-[#4a5d4e] text-white px-6 py-3 rounded-full hover:bg-[#38473b] transition font-semibold w-full md:w-auto justify-center">
        <Phone aria-hidden="true" className="mr-2 h-5 w-5" />
        {gite.phone.display}
      </a>
      <a href={`mailto:${gite.email}`} className="flex items-center bg-white text-[#4a5d4e] px-6 py-3 rounded-full hover:bg-gray-50 transition border border-[#4a5d4e] font-semibold w-full md:w-auto justify-center">
        <Mail aria-hidden="true" className="mr-2 h-5 w-5" />
        {emailLabel}
      </a>
    </div>
  )
}

export default ContactButtons
