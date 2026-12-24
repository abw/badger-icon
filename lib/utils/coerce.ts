import type { ModifierValue } from '../types.js'

export const asFloat = (n: ModifierValue): number =>
  typeof n === 'string'
    ? parseFloat(n)
    : Number(n)

export const asInt = (n: ModifierValue): number =>
  typeof n === 'string'
    ? parseInt(n, 10)
    : Number(n)
