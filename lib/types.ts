import type { ComponentType, CSSProperties, MouseEventHandler } from 'react'
import type { IconName } from './Library.js'

export type Nothing = undefined | null

// A set of properties that we don't know (or don't care) much about
export type PropsObject = {
  [key: string]: unknown
}
export type StringPropsObject = {
  [key: string]: string
}

//-----------------------------------------------------------------------------
// Icon library
//-----------------------------------------------------------------------------

// The definition of an icon can be a string, object or array of either
export type IconSource = string | PropsObject | readonly IconSource[]

export type IconSources = {
  [key: string]: IconSource
}

export type IconDefaults = {
  width:  number,
  height: number,
  type?:  string | null
}

export type IconLibrary = {
  defaults?: Partial<IconDefaults>,
  icons: IconSources
}

//-----------------------------------------------------------------------------
// Styles
//-----------------------------------------------------------------------------

export type StyleProps = {
  [key: string]: string | number | undefined
}

export type StylePropsTable = {
  [key: string]: StyleProps
}

// A style can be a string, e.g. 'fill:red;stroke-width:2', or an object
export type IconStyle = string | StyleProps | CSSProperties

// The value for a modifier is a string if it comes from an icon name (e.g.
// `4` in `arrow-right=4`), or `true` if it doesn't have one (`arrow-right`).
// It can also be a number if it comes from an object, e.g. { right: 4 }
export type ModifierValue = string | number | boolean

export type StyleFunction = (style: StyleProps, value: ModifierValue) => void
export type StyleFunctions = {
  [key: string]: StyleFunction
}

//-----------------------------------------------------------------------------
// Transforms
//-----------------------------------------------------------------------------

// This is the end result of applying all the transform modifiers
export type TransformObject = {
  x: number,
  y: number,
  size: number,
  scaleX: number,
  scaleY: number,
  flipX: boolean,
  flipY: boolean,
  rotate: number
}

// A transform can be a string, e.g. 'rotate:45;grow:4', or an object, e.g.
// { rotate: 45, grow: 4 }
export type IconTransform = string | object

export type TransformFunction = (transform: TransformObject, value: ModifierValue) => void
export type TransformFunctions = {
  [key: string]: TransformFunction
}

//-----------------------------------------------------------------------------
// Icon names
//-----------------------------------------------------------------------------

export type ExpandedPath = {
  path: string,
  type?: string
}

export type SplitIconName = {
  dashes: string[],
  classes: string[],
  style: PropsObject,
}

export type ResolvedIcon = [name: string, dashes: string[], source: IconSource]

//-----------------------------------------------------------------------------
// Icon body
//-----------------------------------------------------------------------------

// An expanded icon body, e.g. { element: 'circle', cx: 10, cy: 20, r: 30 }
export type IconBody = {
  element: string,
  [key: string]: unknown
}

export type BodyGenerator = (arg: string) => IconBody
export type BodyGenerators = {
  [key: string]: BodyGenerator
}

export type SVGElementComponent = ComponentType<PropsObject>

// The dimensions of the viewBox for an icon
export type IconFrame = {
  minx?: number,
  miny?: number,
  width: number,
  height: number,
}

//-----------------------------------------------------------------------------
// Component properties
//-----------------------------------------------------------------------------

// The icon data after everything has been resolved
export type IconData = Partial<IconFrame> & {
  name?: string,
  type?: string | null,
  body?: IconBody,
  style?: IconStyle,
  transform?: IconTransform,
  className?: string
}

export type AccessibleIconProps = {
  title?: string,               // tooltip, and announced by screen readers
  'aria-label'?: string,        // announced by screen readers
  'aria-labelledby'?: string,   // id of an element containing the label
}

export type SVGIconProps = Partial<IconFrame> & AccessibleIconProps & {
  fixedWidth?: boolean,
  name?: string,
  path?: string,
  body?: IconBody,
  style?: IconStyle,
  transform?: TransformObject,
  className?: string,
  onClick?: MouseEventHandler<SVGSVGElement>,
}

// Suggests the names of the icons in the default library, but accepts anything
// because there can be modifiers, multiple names or a custom library.
export type IconNameString = IconName | (string & {})

export type IconProps = Partial<IconFrame> & AccessibleIconProps & {
  fallback?: string | false, // icon to show if there's an error, false to throw it
  fixedWidth?: boolean,     // so that icons with different widths line up
  name?: IconNameString | IconNameString[],
  path?: string,            // path data to use instead of a named icon
  body?: IconSource,        // icon definition to use instead of a named icon
  size?: number,            // viewBox width and height for `path` or `body`
  type?: string | null,     // modifiers, e.g. line, fill, line-thin
  style?: IconStyle,
  transform?: IconTransform,
  className?: string,
  iconsClass?: string,      // class for the wrapper around multiple icons
  library?: IconLibrary,
  onClick?: MouseEventHandler<SVGSVGElement>,
}

export type IconsProps = {
  names: string | string[],
  className?: string
}
