import ContactButtons from '../ContactButtons.jsx'

function FamilyContact() {
  return (
    <section id="contact" className="scroll-mt-8 bg-[#f4ebd8] p-8 md:p-12 rounded-3xl text-center border border-[#e8dac1]">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Préparons votre réunion de famille</h2>
      <p className="text-gray-700 mb-8 max-w-xl mx-auto">
        Donnez-nous les dates envisagées, le nombre d'adultes et l'âge des enfants. Si un proche se déplace difficilement, parlons-en avant de réserver.
      </p>
      <ContactButtons emailLabel="Envoyer un email" />
    </section>
  )
}

export default FamilyContact
