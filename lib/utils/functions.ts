import { isString, splitList } from '@abw/badger-utils'

const countOf = (string: string, char: string) =>
  string.split(char).length - 1

/**
 * Split a string on a separator, ignoring any inside parentheses.
 * @example
 * splitUnbracketed('arrow-fill=var(--blue)', /-/)
 *   // => ['arrow', 'fill=var(--blue)']
 */
export const splitUnbracketed = (string: string, separator: RegExp): string[] => {
  const parts: string[] = []
  let start = 0
  for (const match of string.matchAll(new RegExp(separator, 'g'))) {
    const before = string.slice(0, match.index)
    if (countOf(before, '(') <= countOf(before, ')')) {
      parts.push(string.slice(start, match.index))
      start = match.index + match[0].length
    }
  }
  return [...parts, string.slice(start)]
}

/**
 * Split a string on whitespace, ignoring any at the start or end.  An array
 * is returned with any empty items removed.
 */
export const splitSpace = (value?: string | string[]): string[] =>
  (isString(value) ? splitUnbracketed(value, /\s+/) : splitList(value))
    .filter( item => item.length )

/**
 * Remove any properties that are undefined so that they don't mask default
 * values when objects are merged.
 */
export const definedProps = <T extends object>(props: T): T =>
  Object.fromEntries(
    Object.entries(props).filter( ([ , value]) => value !== undefined )
  ) as T
