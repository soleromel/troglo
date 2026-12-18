import { gite } from '../data/gite.js'

const describeBed = ({ count, type, width, length }) =>
  `${count} × ${type}${width && length ? `, ${width} × ${length} cm` : ''}`

function Sleeping() {
  return (
    <section className="mb-16">
      <h2 className="text-3xl md:text-4xl font-bold text-[#4a5d4e] mb-6 text-center md:text-left">
        Couchages
      </h2>
      <div className="bg-white p-4 md:p-8 rounded-2xl shadow-sm border border-gray-100">
        <table className="w-full text-left text-sm md:text-base text-gray-700">
          <caption className="sr-only">Lits, dimensions et nombre de personnes par pièce</caption>
          <thead className="text-gray-900">
            <tr>
              <th scope="col" className="pb-3 pr-3">Pièce</th>
              <th scope="col" className="pb-3 pr-3">Lits et dimensions</th>
              <th scope="col" className="pb-3 text-right">Personnes</th>
            </tr>
          </thead>
          <tbody>
            {gite.rooms.map(({ name, location, beds, note, sleeps }) => (
              <tr key={name} className="border-t border-gray-100 align-top">
                <th scope="row" className="py-4 pr-3 font-semibold text-gray-900">
                  {name}
                  <span className="block text-sm font-normal text-gray-600">{location}</span>
                </th>
                <td className="py-4 pr-3">
                  <ul className="space-y-1">
                    {beds.map((bed) => (
                      <li key={bed.type}>{describeBed(bed)}</li>
                    ))}
                  </ul>
                  {note && <p className="mt-2 text-sm text-gray-600">{note}</p>}
                </td>
                <td className="py-4 text-right font-semibold text-gray-900">{sleeps}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-gray-200 font-bold text-gray-900">
              <th scope="row" colSpan={2} className="pt-4">Total</th>
              <td className="pt-4 text-right">{gite.capacity}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  )
}

export default Sleeping
