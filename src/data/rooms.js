import { gite } from './gite.js'

export const bedrooms = gite.rooms.filter((room) => room.isBedroom)
export const livingRooms = gite.rooms.filter((room) => !room.isBedroom)

export const sumSleeps = (rooms) => rooms.reduce((total, room) => total + room.sleeps, 0)
