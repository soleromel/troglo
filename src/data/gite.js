// Single source of the facts shown on the site, as confirmed by the owner.
// null means "not provided": never display or guess such a value.
export const gite = {
  name: 'La Troglo à plumes',
  capacity: 14,
  minGuests: 6,
  surface: 290, // m²
  levels: 2,

  // Bed sizes are in cm. The build fails if the sum of "sleeps" differs from "capacity".
  rooms: [
    {
      name: 'Séjour',
      isBedroom: false,
      location: 'Premier niveau',
      sleeps: 2,
      beds: [{ count: 1, type: 'canapé convertible', width: 140, length: 190 }],
      note: 'Pas de volets ni de rideaux occultants',
    },
    {
      name: 'Chambre du Boulanger',
      isBedroom: true,
      location: 'Un demi-niveau sous le séjour',
      sleeps: 3,
      beds: [
        { count: 1, type: 'lit double', width: 200, length: 200 },
        { count: 1, type: 'lit simple', width: 90, length: 200 },
      ],
      note: 'Ancien four à pain',
    },
    {
      name: "Chambre Jardin d'Eden",
      isBedroom: true,
      location: 'Un niveau sous le séjour',
      sleeps: 4,
      beds: [
        { count: 1, type: 'lit double', width: 200, length: 200 },
        { count: 1, type: 'lit simple', width: 90, length: 200 },
        { count: 1, type: 'lit enfant simple', width: null, length: null },
      ],
      note: null,
    },
    {
      name: 'Chambre des Moines',
      isBedroom: true,
      location: 'Un niveau sous le séjour',
      sleeps: 5,
      beds: [
        { count: 3, type: 'lit simple', width: 90, length: 200 },
        { count: 1, type: 'lit double au sol en mezzanine', width: 140, length: 190 },
      ],
      note: 'Mezzanine protégée par un filet, accessible par échelle de meunier',
    },
  ],
  bathrooms: 1,
  showerRooms: 1,
  toilets: 4,
  diningSeats: 13,

  address: {
    street: '5 La Haute Rue',
    postalCode: '49730',
    city: 'Parnay',
    region: 'Anjou',
    country: 'FR',
  },
  geo: { latitude: 47.231847997766245, longitude: 0.007417784192976196 },

  phone: { international: '+33608142844', display: '06 08 14 28 44' },
  email: 'Trogloaplumes@gmail.com',
  availabilityUrl:
    'https://www.gites-de-france.com/fr/pays-de-la-loire/maine-et-loire/le-troglo-plumes-h49g020872',

  // Arrival, departure and stay prices are not fixed: they are agreed by phone.
  checkinTime: null,
  checkoutTime: null,
  // Amounts are in euros.
  prices: { week: null, weekend: null, seasons: null, minimumNights: null },
  included: ['Draps', "Lits faits à l'arrivée"],
  extras: [
    { name: 'Ménage', price: 280, per: null },
    { name: 'Linge de toilette', price: 10, per: 'personne' },
    { name: 'Bois', price: null, per: null },
  ],
  deposit: 800,

  petsAllowed: false,
  parties: {
    allowed: ['EVJF', 'EVG', 'anniversaires'],
    conditions: 'Respecter la tranquillité des voisins et ne pas dépasser la capacité du gîte',
  },

  access: { outdoorSteps: 40, stepsAreApproximate: true, reducedMobility: false },
  parking: {
    reservedSpaces: 2,
    reservedLocation: 'Le long du chemin et des vignes',
    others: [
      { name: 'Stationnement libre au bord de la route', meters: null },
      { name: "Parking public de l'église", meters: 70 },
    ],
  },

  // Temperatures are in °C.
  indoorClimate: { winter: 19, summerMax: 23, dehumidifier: true },
  amenities: [
    'Wi-Fi fibre optique',
    'Cheminée',
    'Terrasse vue sur la Loire',
    'Salon de jardin',
    'Barbecue',
    'Cuisine équipée',
    'Lave-vaisselle',
    'Télévision',
    'Jeux et livres',
    'Chauffage au sol',
    'Déshumidificateur',
  ],
  babyEquipment: ['Lit pliant'],

  distances: [
    { name: 'Boulangerie', meters: 400 },
    { name: 'Caveau du château de Parnay', meters: 400 },
    { name: 'Restaurant', meters: 550 },
    { name: 'Bords de Loire', meters: 750 },
    { name: 'Saumur', meters: 8000 },
    { name: 'Bioparc', meters: 30000 },
  ],

  labels: ['Gîtes de France 3 épis'],
  affiliations: ['Affilié Office de tourisme de Saumur/Anjou'],
}
