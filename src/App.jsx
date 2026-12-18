import { Phone, Mail, Bed, Flame, Check, ChevronDown } from 'lucide-react';
import HeroBackground from './components/HeroBackground.jsx';
import { gite } from './data/gite.js';

const sumSleeps = (rooms) => rooms.reduce((total, room) => total + room.sleeps, 0);

const bedrooms = gite.rooms.filter((room) => room.isBedroom);
const livingRooms = gite.rooms.filter((room) => !room.isBedroom);
const badges = [...gite.labels, ...gite.affiliations];

function App() {
  return (
    <>
      {/* HERO SECTION avec Morphing */}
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

      {/* CONTENU PRINCIPAL */}
      <main className="max-w-5xl mx-auto px-6 py-16">
        
        <div className="text-center md:text-left mb-16">
          <h3 className="text-3xl md:text-4xl font-bold text-[#4a5d4e] mb-6">
            Un Habitat Écologique et Empreint d'Histoire
          </h3>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Véritable troglo creusé dans le tuffeau sur {gite.levels} niveaux, la <strong>Troglo à plumes</strong> vous accueille en famille ou entre amis. 
            Ancien lieu de résidence des moines datant du 11ème siècle, niché sous les vignes dans un cadre protégé à {gite.address.city}, avec une magnifique terrasse vue sur la Loire,
            le gîte offre tout le confort moderne avec de belles matières respectant l'artisanat local et l'âme du lieu.
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            {badges.map((badge) => (
              <span key={badge} className="bg-[#4a5d4e] text-white px-4 py-2 rounded-full text-sm font-semibold shadow-sm">{badge}</span>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h4 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Bed className="mr-3 text-[#4a5d4e]" /> Les Espaces
            </h4>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start"><Check className="mr-2 h-5 w-5 text-green-600 shrink-0" /> Capacité totale : {gite.capacity} personnes (à partir de {gite.minGuests})</li>
              <li className="flex items-start"><Check className="mr-2 h-5 w-5 text-green-600 shrink-0" /> {bedrooms.length} chambres décorées ({sumSleeps(bedrooms)} couchages)</li>
              <li className="flex items-start"><Check className="mr-2 h-5 w-5 text-green-600 shrink-0" /> {livingRooms.length} salon ({sumSleeps(livingRooms)} couchages supplémentaires)</li>
              <li className="flex items-start"><Check className="mr-2 h-5 w-5 text-green-600 shrink-0" /> {gite.bathrooms} salle de bains (ancien pressoir), {gite.showerRooms} salle d'eau, {gite.toilets} WC</li>
              <li className="flex items-start"><Check className="mr-2 h-5 w-5 text-green-600 shrink-0" /> Cuisine toute équipée & Lave-vaisselle</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h4 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Flame className="mr-3 text-[#4a5d4e]" /> Confort & Extérieur
            </h4>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start"><Check className="mr-2 h-5 w-5 text-green-600 shrink-0" /> Chauffage au sol constant ({gite.indoorClimate.winter}°C), max {gite.indoorClimate.summerMax}°C en été</li>
              <li className="flex items-start"><Check className="mr-2 h-5 w-5 text-green-600 shrink-0" /> Grande cheminée active & coin du feu</li>
              <li className="flex items-start"><Check className="mr-2 h-5 w-5 text-green-600 shrink-0" /> Terrasse aménagée avec vue sur la Loire (table, barbecue)</li>
              <li className="flex items-start"><Check className="mr-2 h-5 w-5 text-green-600 shrink-0" /> Fibre optique / Wi-Fi, Télévision, jeux & livres</li>
              <li className="flex items-start"><Check className="mr-2 h-5 w-5 text-green-600 shrink-0" /> Sur la route de la Loire à vélo et le GR de pays</li>
            </ul>
          </div>
        </div>

        <div className="bg-[#f4ebd8] p-8 md:p-12 rounded-3xl text-center max-w-3xl mx-auto border border-[#e8dac1]">
          <h4 className="text-3xl font-bold text-gray-900 mb-4">Réservez votre séjour</h4>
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
        </div>
      </main>
    </>
  );
}

export default App;
