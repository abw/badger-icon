import { definedProps } from './functions.js'
import { expandPath } from './expand.js'
import { iconBodyType } from './body.js'
import { iconPresentation } from './presentation.js'
import { DEFAULT_ICON_WIDTH, DEFAULT_ICON_HEIGHT, FILL } from '../constants.js'
import type { IconProps, SVGIconProps } from '../types.js'

/**
 * Prepare the properties for an icon that is defined by a `path` or `body`
 * property, rather than by the name of an icon in a library.
 */

export const prepareIconProps = ({
  size,
  body,
  ...props
}: Omit<IconProps, 'name'>): SVGIconProps => {
  const { type=FILL, style, transform, ...icon } = {
    width:  size || DEFAULT_ICON_WIDTH,
    height: size || DEFAULT_ICON_HEIGHT,
    ...definedProps(props),
    // the path can have a type prefix, e.g. line:M1,2L3,4
    ...(props.path ? expandPath(props.path) : { })
  }
  return {
    ...icon,
    ...(body ? { body: iconBodyType(body) } : { }),
    ...iconPresentation({
      type,
      styles:     [style],
      transforms: [transform]
    })
  }
}
