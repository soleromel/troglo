import { gite } from './gite.js'

export const findExtra = (name) => gite.extras.find((extra) => extra.name === name)
