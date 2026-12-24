import { hasValue, isObject } from '@abw/badger-utils'
import type { Nothing } from '../types.js'

export type ClassesItem = string | object | Nothing | ClassesItem[]
export type ClassesItems = ClassesItem[]

export const joinClasses = (classes: Array<string|Nothing>) =>
  classes
    .filter(hasValue)
    .filter( name => name.length )
    .join(' ')

export const setKeys = (props: object) =>
  Object.entries(props)
    .filter( ([ , value]) => value )
    .map( ([key]) => key )

export const classes = (...inputs: ClassesItems): string => joinClasses(
  inputs.flatMap(
    input =>
      isObject(input)
        ? setKeys(input)
        : input as string | Nothing
  )
)
