import { fail, isString } from '@abw/badger-utils'
import { splitAttr } from './attrs.js'
import { splitUnbracketed } from './functions.js'
import { styleFunctions } from './styles.js'
import { nullTransform, transformFunctions } from './transform.js'
import { SPLIT_DASH } from '../constants.js'
import type { PropsObject, StyleProps, TransformObject } from '../types.js'

export type Modifiable = PropsObject & {
  style?: unknown,        // must be an object if it's defined
  transform?: unknown,    // must be a TransformObject if it's defined
}

/**
 * Apply style and transform modifiers, updating the `style` and `transform`
 * of the `target`.  The modifiers can be an array or a string in which they're
 * separated by dashes.
 * @example
 * applyModifiers({ }, 'fill=red-right')
 *   // target is now {
 *   //   style: { fill: 'red' },
 *   //   transform: { ...nullTransform, rotate: 90 }
 *   // }
 */

export function applyModifiers(
  target: Modifiable,
  modifiers: string | string[]
): void {
  const mods = isString(modifiers)
    ? splitUnbracketed(modifiers, SPLIT_DASH)
    : modifiers

  for (const modifier of mods.filter( mod => mod.length )) {
    const [name, value] = splitAttr(modifier)
    const lcname = name.toLowerCase()
    const styler = styleFunctions[lcname]
    if (styler) {
      styler(
        (target.style ||= { }) as StyleProps,
        value
      )
      continue
    }
    const transformer = transformFunctions[lcname]
      || fail(`Invalid style or transform: ${lcname}`)
    transformer(
      (target.transform ||= { ...nullTransform }) as TransformObject,
      value
    )
  }
}
