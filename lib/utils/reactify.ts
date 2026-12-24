import { isObject, isString } from '@abw/badger-utils'
import { parseAttrs } from './attrs.js'
import type { CSSProperties, SVGProps } from 'react'
import type { IconStyle, Nothing, PropsObject, StyleProps } from '../types.js'

/**
 * Convert the name of an SVG attribute or CSS property into the React
 * equivalent.  CSS variables, data and aria attributes are left unchanged.
 * @example
 * reactifyName('fill-rule')      // => 'fillRule'
 * reactifyName('class')          // => 'className'
 * reactifyName('--draw-length')  // => '--draw-length'
 */

export const reactifyName = (name: string): string => {
  if (name === 'class') {
    return 'className'
  }
  return name.match(/^(--|data-|aria-)/)
    ? name
    : name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase())
}

/**
 * Convert the names of all properties in an object.  Anything that isn't an
 * object is returned unchanged.
 */

export const reactify = <T extends object | string | Nothing>(props: T) =>
  isObject(props)
    ? Object.fromEntries(
      Object.entries(props).map(
        ([name, value]) => [reactifyName(name), value]
      )
    )
    : props

/**
 * Convert a style specified as a string or object to an object with React
 * property names.
 * @example
 * reactifyStyle('fill:red;stroke-width:2')
 *   // => { fill: 'red', strokeWidth: '2' }
 */

export const reactifyStyle = (style: IconStyle | Nothing) =>
  reactify(
    isString(style)
      ? parseAttrs(style)
      : { ...style }
  ) as CSSProperties & StyleProps

/**
 * Convert properties for an SVG element so they can be passed to React.
 */

export function reactProps<E extends SVGElement>({
  style,
  ...props
}: PropsObject): SVGProps<E> {
  return {
    style: style
      ? reactifyStyle(style as IconStyle)
      : undefined,
    ...reactify(props)
  }
}

/** @deprecated This was a typo, use {@link reactify} */
export const reactifty = reactify

/** @deprecated Use {@link reactifyStyle} */
export const reactiftyString = (string: string | Nothing) =>
  string
    ? reactifyStyle(string)
    : null
