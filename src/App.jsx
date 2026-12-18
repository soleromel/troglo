import Access from './components/Access.jsx'
import Booking from './components/Booking.jsx'
import Essentials from './components/Essentials.jsx'
import Faq from './components/Faq.jsx'
import Hero from './components/Hero.jsx'
import Presentation from './components/Presentation.jsx'
import Pricing from './components/Pricing.jsx'
import Sleeping from './components/Sleeping.jsx'

function App() {
  return (
    <>
      <Hero />
      <main className="max-w-5xl mx-auto px-6 py-16">
        <Essentials />
        <Presentation />
        <Sleeping />
        <Pricing />
        <Access />
        <Faq />
        <Booking />
      </main>
    </>
  )
}

export default App
