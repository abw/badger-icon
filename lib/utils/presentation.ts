import { applyModifiers, type Modifiable } from './modifiers.js'
import { reactifyStyle } from './reactify.js'
import { transformData } from './transform.js'
import type { IconStyle, IconTransform, Nothing, StyleProps, TransformObject } from '../types.js'

export type PresentationOptions = {
  type?: string | null,                      // e.g. line, fill, line-thin
  styles?: Array<IconStyle | Nothing>,       // later styles take precedence
  transforms?: Array<IconTransform | Nothing>,   // these are all combined
  modifiers?: string | string[]              // e.g. from the icon name
}

export type Presentation = {
  style?: StyleProps,
  transform?: TransformObject
}

/**
 * Work out the `style` and `transform` for an icon.  The styles defined by
 * the `type` have the lowest precedence, then any explicit `styles`, and then
 * the `modifiers`.
 */

export function iconPresentation({
  type,
  styles=[],
  transforms=[],
  modifiers=[]
}: PresentationOptions): Presentation {
  const target: Modifiable = { }

  for (const transform of transforms) {
    if (transform) {
      target.transform = transformData(transform, target.transform as TransformObject | undefined)
    }
  }
  if (type) {
    applyModifiers(target, type)
  }
  for (const style of styles) {
    if (style) {
      target.style = { ...target.style as StyleProps, ...reactifyStyle(style) }
    }
  }
  applyModifiers(target, modifiers)

  return target as Presentation
}
