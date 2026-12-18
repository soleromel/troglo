import { gite } from './gite.js'

const { outdoorSteps, stepsAreApproximate } = gite.access

export const outdoorStairs = `${stepsAreApproximate ? 'environ ' : ''}${outdoorSteps} marches`

export const formatDistance = (meters) => (meters < 1000 ? `${meters} m` : `${meters / 1000} km`)

export const distanceTo = (name) =>
  formatDistance(gite.distances.find((place) => place.name === name).meters)
