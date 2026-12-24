import { fail, isString, noValue } from '@abw/badger-utils'
import { parseAttrs } from './attrs.js'
import { asFloat } from './coerce.js'
import type {
  IconTransform, ModifierValue, Nothing, TransformFunctions, TransformObject
} from '../types.js'

// Derived from the transform code from FontAwesome:
// https://github.com/FortAwesome/Font-Awesome/blob/6.x/js-packages/%40fortawesome/fontawesome-svg-core/index.js#L2706

export const nullTransform: TransformObject = {
  x:      0,
  y:      0,
  size:   16,
  scaleX: 1,
  scaleY: 1,
  flipX:  false,
  flipY:  false,
  rotate: 0
}

export const transformFunctions: TransformFunctions = {
  flip: (transform, value) => {
    if (isString(value) && value.match(/^y$/i)) {
      transform.flipY = ! transform.flipY
    }
    else {
      transform.flipX = ! transform.flipX
    }
  },

  flipx: transform => {
    transform.flipX = ! transform.flipX
  },

  flipy: transform => {
    transform.flipY = ! transform.flipY
  },

  grow: (transform, value) => {
    transform.size += asFloat(value)
  },

  shrink: (transform, value) => {
    transform.size -= asFloat(value)
  },

  scalex: (transform, value) => {
    transform.scaleX *= asFloat(value)
  },

  scaley: (transform, value) => {
    transform.scaleY *= asFloat(value)
  },

  // The direction modifiers rotate the icon if they don't have a value (e.g.
  // `arrow-right`) or move it if they do (e.g. `arrow-right=4`)
  left: (transform, value) => {
    if (value === true) {
      transform.rotate -= 90
    }
    else {
      transform.x -= asFloat(value)
    }
  },

  right: (transform, value) => {
    if (value === true) {
      transform.rotate += 90
    }
    else {
      transform.x += asFloat(value)
    }
  },

  up: (transform, value) => {
    // icons point up by default so there's nothing to do if there's no value
    if (value !== true) {
      transform.y -= asFloat(value)
    }
  },

  down: (transform, value) => {
    if (value === true) {
      transform.rotate += 180
    }
    else {
      transform.y += asFloat(value)
    }
  },

  rotate: (transform, value) => {
    transform.rotate += asFloat(value)
  }
}
transformFunctions['flop']   = transformFunctions.flipy
transformFunctions['flip-x'] = transformFunctions.flipx
transformFunctions['flip-y'] = transformFunctions.flipy

/**
 * Apply the transforms in a string or object to the `target`.
 * @example
 * transformData('rotate:45;grow:4')
 * transformData({ rotate: 45, grow: 4 })
 *   // => { ...nullTransform, rotate: 45, size: 20 }
 */

export function transformData(
  transform: IconTransform | Nothing,
  target: TransformObject = { ...nullTransform }
): TransformObject {
  const attrs = isString(transform)
    ? parseAttrs(transform)
    : (transform || { })

  for (const [name, value] of Object.entries(attrs)) {
    // ignore anything explicitly disabled, e.g. { flipX: false }
    if (value === false || noValue(value)) {
      continue
    }
    const lcname = name.toLowerCase()
    const transformer = transformFunctions[lcname]
      || fail(`Invalid transform: ${lcname}`)
    transformer(target, value as ModifierValue)
  }
  return target
}
