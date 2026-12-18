import ContactButtons from '../ContactButtons.jsx'

function FriendsContact() {
  return (
    <section id="contact" className="scroll-mt-8 bg-[#f4ebd8] p-8 md:p-12 rounded-3xl text-center border border-[#e8dac1]">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Parlez-nous de votre week-end</h2>
      <p className="text-gray-700 mb-8 max-w-xl mx-auto">
        Indiquez vos dates, le nombre d'amis et l'occasion s'il y en a une. Le SMS est le moyen le plus simple de nous joindre.
      </p>
      <ContactButtons emailLabel="Écrire un email" />
    </section>
  )
}

export default FriendsContact
