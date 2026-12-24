import { fail, hasValue, isArray, isObject, isString } from '@abw/badger-utils'
import { joinClasses } from './classes.js'
import { applyModifiers } from './modifiers.js'
import { iconBodyGenerators } from './generators.js'
import { iconPresentation } from './presentation.js'
import { splitIconName } from './split.js'
import { ARRAY, PATH, RECT, SVG } from '../constants.js'
import type { IconBody, IconData, IconSource, IconStyle, PropsObject } from '../types.js'

// Properties in the definition of an icon that are for the icon as a whole...
const VIEWBOX_PROPS = ['minx', 'miny', 'width', 'height']
const ICON_PROPS    = [...VIEWBOX_PROPS, 'type', 'style', 'className', 'transform']

// ...unless the definition is for a single `element`, in which case the style,
// etc., belong to that element.  A `rect` also has its own width and height.
const ELEMENT_PROPS = [...VIEWBOX_PROPS, 'type']
const RECT_PROPS    = ['minx', 'miny', 'type']

const iconProps = (data: PropsObject) =>
  data.element
    ? data.element === RECT
      ? RECT_PROPS
      : ELEMENT_PROPS
    : ICON_PROPS

/**
 * Expands the `data` for an icon by calling {@link iconBodyType()} and assigns
 * the returned value to `icon.body`.  The `data` can be a string, object or
 * array.  If `data` is an object then any properties that relate to the icon as
 * a whole (e.g. `width`, `height`, `type`, `style`) are assigned to the `icon`.
 * @example
 * iconBody({ }, { path: 'M1,2L3,4', type: 'line', width: 24 })
 *   // => {
 *   //   type: 'line',
 *   //   width: 24,
 *   //   body: { element: 'path', d: 'M1,2L3,4' }
 *   // }
 */

export function iconBody<Icon extends IconData>(
  icon: Icon,
  data: IconSource,
): Icon {
  if (! isObject(data)) {
    icon.body = iconBodyType(data)
    return icon
  }

  const { body, ...props } = data as PropsObject

  if (body) {
    // If the object has its own 'body' property then all the other properties
    // are for the icon, e.g. { body: 'circle:10 20 30', width: 120 }
    icon.body = iconBodyType(body as IconSource)
    return Object.assign(icon, props)
  }

  // Otherwise we move the properties for the icon and the rest are the body
  for (const name of iconProps(props)) {
    if (props[name] !== undefined) {
      Object.assign(icon, { [name]: props[name] })
    }
    delete props[name]
  }
  icon.body = iconObjectBody(props)
  return icon
}

/**
 * Expand an icon body specified as a string, object or array.
 * @example
 * iconBodyType('circle:10 20 30')
 *   // { element: 'circle', cx: 10, cy: 20, r: 30 }
 * iconBodyType({ circle: '10 20 30' })
 *   // { element: 'circle', cx: 10, cy: 20, r: 30 }
 * iconBodyType([ 'circle:10 20 30', { rect: '1 2 3 4' } ])
 *   // {
 *   //   element: 'array',
 *   //   items: [
 *   //     { element: 'circle', cx: 10, cy: 20, r: 30 }
 *   //     { element: 'rect', x: 1, y: 2, width: 3, height: 4 }
 *   //   ]
 *   // }
 */

export const iconBodyType = (
  data: IconSource,
): IconBody => {
  if (isString(data)) {
    return iconStringBody(data)
  }
  if (isArray(data)) {
    return iconArrayBody(data as IconSource[])
  }
  if (isObject(data)) {
    return iconObjectBody(data as PropsObject)
  }
  fail(`Cannot parse icon data: ${data}`)
}

/**
 * Expand an icon body specified as a string.  This can be SVG text (`string`
 * starts with `<` following any optional whitespace), a `type:data` string
 * providing the data for a particular source type, or a string without any
 * `type:` prefix which is assumed to be path data.
 *
 * The `type` can include modifiers and classes.  If the data is path data (i.e.
 * it starts with an `M`) then the element name can be omitted.
 * @example
 * iconStringBody('<line ...>')
 *   // => { element: 'svg', svg: '<line ...>' }
 * iconStringBody('circle:10 20 30')
 *   // => { element: 'circle', cx: 10, cy: 20, r: 30 }
 * iconStringBody('M1,2L3,4')
 *   // => { element: 'path', d: 'M1,2L3,4' }
 * iconStringBody('fill:M1,2L3,4')
 *   // => { element: 'path', d: 'M1,2L3,4', style: { fill: 'currentColor' } }
 */

export function iconStringBody(
  string: string
): IconBody {
  if (string.match(/^\s*</)) {
    // A string is raw SVG if the first non-whitespace character is <
    return {
      element: SVG,
      svg: string.trimStart()
    }
  }

  const match = string.match(/^(.*?):(.*)/s)
  if (! match) {
    // without a prefix we assume it's path data
    return {
      element: PATH,
      d: string
    }
  }

  const [ , prefix, data] = match
  const { dashes, classes } = splitIconName(prefix)

  // NOTE: 'line' is both an element and a type, so 'line:10 20 30 40' is a line
  // element, but 'line:M10,20L30,40' is a path with the line type applied
  const isTypedPath = dashes[0] !== PATH && data.match(/^\s*m/i)
  const element     = isTypedPath ? PATH : dashes[0]
  const modifiers   = isTypedPath ? dashes : dashes.slice(1)
  const generator   = iconBodyGenerators[element]
    || fail(`Invalid icon data element: ${element}`)
  const body        = generator(data)

  if (classes.length) {
    body.className = joinClasses(classes)
  }
  applyModifiers(body, modifiers)

  return body
}

/**
 * Expand an icon body specified as an object.  If the object contains an
 * `element` property then it is assumed that it's already expanded and a
 * copy of the object is returned.  Otherwise we look for a property matching
 * a body generator function.  Either can have style `modifiers`.
 * @example
 * iconObjectBody({ element: 'circle', cx: 10, cy: 20, r: 30 })
 *   // => { element: 'circle', cx: 10, cy: 20, r: 30 }
 * iconObjectBody({ circle: '10 20 30' })
 *   // => { element: 'circle', cx: 10, cy: 20, r: 30 }
 * iconObjectBody({ circle: '10 20 30', modifiers: 'fill=red' })
 *   // => { element: 'circle', cx: 10, cy: 20, r: 30, style: { fill: 'red' } }
 */

export function iconObjectBody(
  { modifiers, ...object }: PropsObject,
): IconBody {
  const body = object.element
    ? object as IconBody
    : generateObjectBody(object)

  if (! iconBodyGenerators[body.element]) {
    fail(`Invalid icon data element: ${body.element}`)
  }

  if (modifiers) {
    Object.assign(
      body,
      iconPresentation({
        styles:    [body.style as IconStyle | undefined],
        modifiers: modifiers as string | string[]
      })
    )
  }
  return body
}

// Look for a path, polygon, polyline or other property that corresponds to a
// generator function and use it to generate the body.  Any other properties
// (e.g. style) are added to it.
function generateObjectBody(object: PropsObject): IconBody {
  const element = Object.keys(iconBodyGenerators).find(
    name => hasValue(object[name])
  ) || fail(`Cannot parse icon data: ${JSON.stringify(object)}`)

  const { [element]: data, type, ...props } = object
  const body = element === ARRAY
    ? iconArrayBody(data as IconSource[])
    : iconBodyGenerators[element](data as string)

  return { ...props, ...body }
}

/**
 * Expand an icon body specified as an array.  Each of the items in the
 * array can be a string, object or array.  Nested arrays are flattened.
 * @example
 * iconArrayBody([ 'circle:10 20 30', 'rect:0 0 100 100' ])
 *   // => {
 *   //   element: 'array',
 *   //   items: [
 *   //     { element: 'circle', cx: 10, cy: 20, r: 30 }
 *   //     { element: 'rect', x: 0, y: 0, width: 100, height: 100 }
 *   //   ]
 *   // }
 */

export function iconArrayBody(
  array: readonly IconSource[]
): IconBody {
  return {
    element: ARRAY,
    items: array.flatMap(
      item => {
        const body = iconBodyType(item)
        return isArray(item)
          ? body.items as IconBody[]
          : body
      }
    )
  }
}
