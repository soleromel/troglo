import Booking from './components/Booking.jsx'
import Hero from './components/Hero.jsx'
import Presentation from './components/Presentation.jsx'

function App() {
  return (
    <>
      <Hero />
      <main className="max-w-5xl mx-auto px-6 py-16">
        <Presentation />
        <Booking />
      </main>
    </>
  )
}

export default App
