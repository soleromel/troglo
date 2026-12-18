import { ChevronDown } from 'lucide-react'
import HeroBackground from './HeroBackground.jsx'

function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <HeroBackground />

      <div className="absolute inset-0 bg-black/20 z-10"></div>

      <div className="relative z-20 text-center px-4 max-w-4xl mt-16">
        <h2 className="text-5xl md:text-7xl font-bold text-adaptive tracking-tight leading-tight">
          Bienvenue pour une parenthèse troglo
        </h2>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <ChevronDown className="h-8 w-8 text-white drop-shadow-md" />
      </div>
    </section>
  )
}

export default Hero
