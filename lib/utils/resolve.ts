import { fail } from '@abw/badger-utils'
import { DASH } from '../constants.js'
import { iconBody } from './body.js'
import { joinClasses } from './classes.js'
import { iconDefaults } from './defaults.js'
import { definedProps } from './functions.js'
import { iconPresentation } from './presentation.js'
import { reactifyStyle } from './reactify.js'
import { splitIconName } from './split.js'
import type {
  IconData, IconLibrary, IconProps, IconSources, IconStyle, ResolvedIcon, SVGIconProps
} from '../types.js'

/**
 * Determine the longest slice of the dashed components that matches the name
 * of an icon in the icon library.  Returns an array containing the matched
 * name, an array of unused dashes and the icon source data.
 * @example
 * resolveIconName(
 *   ['name1', 'name2', 'style1', 'style2'],
 *   { 'name1-name2': 'line: 1,2 3,4' }
 * )
 * // => [
 * //   'name1-name2',
 * //   ['style1', 'style2'],
 * //   'line: 1,2 3,4'
 * // ]
 */

export const resolveIconName = (
  dashes: string[],
  icons: IconSources
): ResolvedIcon | null => {
  for (let n = dashes.length; n > 0; n--) {
    const slice = dashes.slice(0, n).join(DASH)
    if (icons[slice]) {
      return [
        slice,
        dashes.slice(n),
        icons[slice]
      ]
    }
  }
  return null
}

/**
 * Look up an icon in the library and combine the icon data with any modifiers,
 * classes and styles in the `uri`, and any additional `props` passed to the
 * Icon component.
 * @example
 * resolveIconData('arrow-right.red', Library)
 * // => {
 * //   name: 'arrow',
 * //   width: 512,
 * //   height: 512,
 * //   className: 'red',
 * //   body: { element: 'path', d: 'M96,224L256,64...' },
 * //   style: { fill: 'none', stroke: 'currentColor', ... },
 * //   transform: { ...nullTransform, rotate: 90 }
 * // }
 */

export const resolveIconData = (
  uri: string,
  library: IconLibrary,
  props: Omit<IconProps, 'name' | 'body'> = { }
): SVGIconProps => {
  const { icons, defaults } = library
  const { dashes, classes, style: query } = splitIconName(uri)
  const [name, modifiers, source] = resolveIconName(dashes, icons)
    || fail(`No icon found matching any leading subset of ${dashes.join(DASH)}`)

  // what the icon library says, and what was passed to the component
  const data  = iconBody<IconData>({ name }, source)
  const given = definedProps(props)

  const { type: ignored, ...icon } = {
    ...iconDefaults,
    ...defaults,
    ...given,
    ...data
  }
  // An explicit type overrides the one in the icon data.  Either can be null
  // to indicate that no styles should be applied
  const type = [given.type, data.type, defaults?.type, iconDefaults.type].find(
    type => type !== undefined
  )
  const className = joinClasses([data.className, ...classes, given.className])

  const { style, transform } = iconPresentation({
    type,
    styles:     [data.style, given.style],
    transforms: [data.transform, given.transform],
    modifiers
  })

  return {
    ...icon,
    className: className || undefined,
    style: {
      ...style,
      ...reactifyStyle(query as IconStyle)
    },
    transform
  }
}

/**
 * A wrapper around {@link resolveIconData()} which reports the name of the icon
 * if there's an error.
 */

export const resolveIcon: typeof resolveIconData = (uri, library, props) => {
  try {
    return resolveIconData(uri, library, props)
  }
  catch (error) {
    const message = error instanceof Error
      ? error.message
      : String(error)
    throw new Error(
      `Badger Icon failed to render icon "${uri}". ${message}`,
      { cause: error }
    )
  }
}
