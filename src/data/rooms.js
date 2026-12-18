import { gite } from './gite.js'

export const bedrooms = gite.rooms.filter((room) => room.isBedroom)
export const livingRooms = gite.rooms.filter((room) => !room.isBedroom)

export const sumSleeps = (rooms) => rooms.reduce((total, room) => total + room.sleeps, 0)

// Two people share any bed at least this wide, sofa bed included.
const DOUBLE_BED_MIN_WIDTH = 140 // cm

const countBeds = (rooms, matches) =>
  rooms
    .flatMap((room) => room.beds)
    .filter(matches)
    .reduce((total, bed) => total + bed.count, 0)

export const countDoubleBeds = (rooms) =>
  countBeds(rooms, (bed) => bed.width >= DOUBLE_BED_MIN_WIDTH)
export const countSingleBeds = (rooms) =>
  countBeds(rooms, (bed) => bed.width < DOUBLE_BED_MIN_WIDTH)
