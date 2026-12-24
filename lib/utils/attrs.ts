import { splitUnbracketed } from './functions.js'
import type { PropsObject } from '../types.js'

/**
 * Split a string of the form `name=value` or `name:value`.  Only the first
 * separator is significant so the value can contain either character. The
 * value is `true` if there isn't a separator.
 * @example
 * splitAttr('fill=red')               // => ['fill', 'red']
 * splitAttr('fill:url(http://a.b/)')  // => ['fill', 'url(http://a.b/)']
 * splitAttr('flipx')                  // => ['flipx', true]
 */

export function splitAttr(string: string): [name: string, value: string | true] {
  const n = string.search(/[:=]/)
  return n < 0
    ? [string.trim(), true]
    : [string.slice(0, n).trim(), string.slice(n + 1).trim()]
}

/**
 * Parse a string of attributes separated by `;` or `&`.
 * @example
 * parseAttrs('fill:red;stroke-width=2&foo')
 *   // => { fill: 'red', 'stroke-width': '2', foo: true }
 */

export function parseAttrs(string: string): PropsObject {
  return Object.fromEntries(
    splitUnbracketed(string, /[;&]/)
      .filter( attr => attr.trim().length )
      .map(splitAttr)
  )
}
