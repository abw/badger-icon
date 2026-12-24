import { fail, isString } from '@abw/badger-utils'
import { parseAttrs } from './attrs.js'
import { CURRENT_COLOR, NONE } from '../constants.js'
import type {
  ModifierValue, StyleFunction, StyleFunctions, StyleProps, StylePropsTable
} from '../types.js'

// NOTE: A percentage value for stroke-width is always computed as a
// percentage of the normalized viewBox diagonal length.  The values
// used below are based on multiples of a single pixel in an SVG with a
// height/width of 16px, i.e. 1em.  So a stroke-width of 1 unit, should
// be 1/16th of the height or width.  Assuming a square icon, the diagonal
// would be 1.4142 x 16px = 22.627px.  So to get a stroke width equivalent
// to 1px we can express it as 1 / 22.627 = 4.42%

const baseWidth     = 4.42
const widthMultiple = (n: number) => `${baseWidth * n}%`

export const nullStyle: StyleProps = { }

export const styles: StylePropsTable = {
  outline: {
    fill:   NONE,
    stroke: CURRENT_COLOR,
    strokeWidth: widthMultiple(2),
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    strokeMiterlimit: '1.5'
  },
  solid: {
    fill:   CURRENT_COLOR,
    stroke: NONE,
  },
  round: {
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    strokeMiterlimit: '1.5'
  },
  square: {
    strokeLinecap: 'square',
    strokeLinejoin: 'miter',
    strokeMiterlimit: '1.5'
  },
  butt: {
    strokeLinecap: 'butt',
  },
  bevel: {
    strokeLinejoin: 'bevel',
  },
  thinnest: {
    strokeWidth: widthMultiple(0.5),
  },
  thinner: {
    strokeWidth: widthMultiple(1),
  },
  thin: {
    strokeWidth: widthMultiple(1.5),
  },
  medium: {
    strokeWidth: widthMultiple(2.0),
  },
  thick: {
    strokeWidth: widthMultiple(2.5),
  },
  thicker: {
    strokeWidth: widthMultiple(3),
  },
  thickest: {
    strokeWidth: widthMultiple(3.5),
  },
  line: { }
}
styles.line = styles.outline

// Style functions that set a color, defaulting to the current color
const setColor = (name: string): StyleFunction =>
  (style, color) => {
    style[name] = color === true
      ? CURRENT_COLOR
      : String(color)
  }

// Style functions that set a property to whatever value is specified.  They
// have no effect without one.
const setValue = (name: string): StyleFunction =>
  (style, value) => {
    if (value !== true) {
      style[name] = String(value)
    }
  }

const setStrokeWidth: StyleFunction = (style, value) => {
  if (value === true) {
    fail('A value is required for strokewidth, e.g. strokewidth=2')
  }
  const width = String(value)
  style.strokeWidth = width.match(/^[\d.]+$/)
    ? widthMultiple(parseFloat(width))
    : width
}

export const styleFunctions: StyleFunctions = {
  // functions to apply each of the styles defined above
  ...Object.fromEntries(
    Object.entries(styles).map(
      ([name, props]): [string, StyleFunction] => [
        name,
        style => { Object.assign(style, props) }
      ]
    )
  ),

  fill:          setColor('fill'),
  stroke:        setColor('stroke'),
  nofill:        style => { delete style.fill },
  nostroke:      style => { delete style.stroke },
  strokewidth:   setStrokeWidth,
  opacity:       setValue('opacity'),
  fillopacity:   setValue('fillOpacity'),
  strokeopacity: setValue('strokeOpacity'),
  dasharray:     setValue('strokeDasharray'),
  drawlength:    setValue('--draw-length'),
  drawtime:      setValue('--draw-time'),
  filltime:      setValue('--fill-time'),
}

/**
 * Apply the style modifiers in a string or object to the `target`.
 * @example
 * styleData('stroke:red;thin')
 *   // => { stroke: 'red', strokeWidth: '6.63%' }
 */

export function styleData(
  style: string | object,
  target: StyleProps = { ...nullStyle }
): StyleProps {
  const attrs = isString(style)
    ? parseAttrs(style)
    : (style || { })

  for (const [name, value] of Object.entries(attrs)) {
    const lcname = name.toLowerCase()
    const styler = styleFunctions[lcname]
      || fail(`Invalid style: ${lcname}`)
    styler(target, value as ModifierValue)
  }
  return target
}
