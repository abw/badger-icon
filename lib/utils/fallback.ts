import Library from '../Library.js'
import { DEFAULT_FALLBACK } from '../constants.js'
import { joinClasses } from './classes.js'
import { resolveIcon } from './resolve.js'
import { splitIconName } from './split.js'
import type { IconLibrary, IconProps, SVGIconProps } from '../types.js'

export type FallbackOptions = {
  name?: string,                // the icon that couldn't be rendered
  fallback?: string | false,    // the icon to use instead, false to throw errors
  library?: IconLibrary,
  props?: IconProps
}

// Errors that have already been reported, so that we only do it once
const reported = new Set<string>()

const reportError = (error: unknown) => {
  const message = error instanceof Error
    ? error.message
    : String(error)
  if (! reported.has(message)) {
    reported.add(message)
    console.error(message)
  }
}

/**
 * Call the `resolve` function to resolve an icon.  If it throws an error then
 * report it and return the `fallback` icon instead, so that one bad icon
 * doesn't stop the whole page from rendering.
 */

export function withFallback(
  resolve: () => SVGIconProps,
  {
    name='',
    fallback=DEFAULT_FALLBACK,
    library=Library,
    props={ }
  }: FallbackOptions
): SVGIconProps {
  try {
    return resolve()
  }
  catch (error) {
    if (fallback === false) {
      throw error
    }
    reportError(error)

    // Keep any classes that were in the name as they may set the size or color.
    // The type, style and transform are ignored as they may be what's broken.
    const { onClick, className, title, fixedWidth } = props
    const fallbackProps = {
      onClick,
      title,
      fixedWidth,
      'aria-label': props['aria-label'],
      'aria-labelledby': props['aria-labelledby'],
      className: joinClasses([...splitIconName(name).classes, className]),
    }
    try {
      return resolveIcon(fallback, library, fallbackProps)
    }
    catch {
      // a custom library might not define the fallback icon
      return resolveIcon(DEFAULT_FALLBACK, Library, fallbackProps)
    }
  }
}
