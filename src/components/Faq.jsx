import { distanceTo, outdoorStairs } from '../data/access.js'
import { gite } from '../data/gite.js'
import { bedrooms, livingRooms, sumSleeps } from '../data/rooms.js'

const { capacity, indoorClimate, parties } = gite
const findExtra = (name) => gite.extras.find((extra) => extra.name === name)

const QUESTIONS = [
  {
    question: 'Fait-il froid ou humide dans un gîte troglodyte ?',
    answer: `Il fait ${indoorClimate.winter} °C l'hiver, avec le chauffage au sol, et ${indoorClimate.summerMax} °C au maximum l'été. Le gîte est équipé d'un déshumidificateur.`,
  },
  {
    question: 'Combien de personnes peuvent dormir sur place ?',
    answer: `${capacity} personnes au maximum : ${sumSleeps(bedrooms)} dans les ${bedrooms.length} chambres et ${sumSleeps(livingRooms)} sur le canapé convertible du séjour. L'un de ces ${capacity} couchages est un lit enfant, dans la chambre Jardin d'Eden.`,
  },
  {
    question: 'Le gîte convient-il à de jeunes enfants ou à des personnes âgées ?',
    answer: `Cela dépend de leur aisance dans les escaliers : on accède au gîte par un escalier extérieur d'${outdoorStairs}, et les chambres sont plus bas que le séjour. Dans la chambre des Moines, la mezzanine n'est accessible que par une échelle de meunier. La chambre Jardin d'Eden a un lit enfant simple, et un lit pliant est disponible pour un jeune enfant.`,
  },
  {
    question: 'Les animaux sont-ils acceptés ?',
    answer: gite.petsAllowed
      ? 'Oui, les animaux sont acceptés.'
      : 'Non, les animaux ne sont pas acceptés.',
  },
  {
    question: 'Peut-on y organiser une fête ?',
    answer: `Oui, pour ces occasions : ${parties.allowed.join(', ')}. Il faut ${parties.conditions}, soit ${capacity} personnes.`,
  },
  {
    question: 'Les draps et le ménage sont-ils inclus ?',
    answer: `Les draps sont inclus et les lits sont faits à l'arrivée. Le ménage est en supplément, à ${findExtra('Ménage').price} €. Le linge de toilette aussi, à ${findExtra('Linge de toilette').price} € par personne.`,
  },
  {
    question: 'Que peut-on faire à pied ou à vélo ?',
    answer: `À pied, la boulangerie est à ${distanceTo('Boulangerie')}, le caveau du château de Parnay à ${distanceTo('Caveau du château de Parnay')}, un restaurant à ${distanceTo('Restaurant')} et les bords de Loire à ${distanceTo('Bords de Loire')}. Le gîte est sur la route de la Loire à Vélo et du GR de pays. Saumur est à ${distanceTo('Saumur')}.`,
  },
]

function Faq() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-[#4a5d4e] mb-6 text-center md:text-left">
        Questions fréquentes
      </h2>
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 space-y-8">
        {QUESTIONS.map(({ question, answer }) => (
          <div key={question}>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{question}</h3>
            <p className="text-gray-700 leading-relaxed">{answer}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Faq
