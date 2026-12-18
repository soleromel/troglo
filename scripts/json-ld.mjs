import { gite } from '../src/data/gite.js'
import { SHARE_IMAGE, SITE_URL } from './site.mjs'

const { address, capacity, geo } = gite

const lodging = {
  '@context': 'https://schema.org',
  '@type': 'LodgingBusiness',
  name: gite.name,
  description: `Gîte troglodyte creusé dans le tuffeau sur ${gite.levels} niveaux à ${address.city}, Anjou. Ancienne demeure de moines du 11ème siècle, niché sous les vignes avec terrasse vue sur la Loire. Capacité ${capacity} personnes.`,
  url: `${SITE_URL}/`,
  telephone: gite.phone.international,
  email: gite.email,
  image: SHARE_IMAGE,
  address: {
    '@type': 'PostalAddress',
    streetAddress: address.street,
    addressLocality: address.city,
    postalCode: address.postalCode,
    addressRegion: address.region,
    addressCountry: address.country,
  },
  geo: { '@type': 'GeoCoordinates', ...geo },
  numberOfRooms: gite.rooms.filter((room) => room.isBedroom).length,
  maximumAttendeeCapacity: capacity,
  petsAllowed: gite.petsAllowed,
  amenityFeature: gite.amenities.map((name) => ({
    '@type': 'LocationFeatureSpecification',
    name,
    value: true,
  })),
  checkinTime: gite.checkinTime,
  checkoutTime: gite.checkoutTime,
}

const omitNull = (key, value) => value ?? undefined

export const renderJsonLd = () => {
  // "<" is escaped so that no value can close the script element.
  const json = JSON.stringify(lodging, omitNull, 2).replaceAll('<', '\\u003c')
  return `<script type="application/ld+json">\n${json}\n</script>`
}
