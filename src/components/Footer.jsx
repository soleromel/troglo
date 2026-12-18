import { gite } from '../data/gite.js'

function Footer() {
  return (
    <footer className="bg-troglo-dark px-6 py-8 text-center text-sm text-troglo-light">
      {`${gite.name} – Gîte troglodyte à ${gite.address.city}, Anjou`}
    </footer>
  )
}

export default Footer
