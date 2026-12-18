import FamilyBaby from '../components/family-reunion/FamilyBaby.jsx'
import FamilyBeds from '../components/family-reunion/FamilyBeds.jsx'
import FamilyConstraints from '../components/family-reunion/FamilyConstraints.jsx'
import FamilyContact from '../components/family-reunion/FamilyContact.jsx'
import FamilyIntro from '../components/family-reunion/FamilyIntro.jsx'

function FamilyReunion() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <FamilyIntro />
      <FamilyBeds />
      <FamilyConstraints />
      <FamilyBaby />
      <FamilyContact />
    </main>
  )
}

export default FamilyReunion
