import { SPLIT_CSS, SPLIT_DASH } from '../constants.js'
import { parseAttrs } from './attrs.js'
import { splitUnbracketed } from './functions.js'
import type { SplitIconName } from '../types.js'

/**
 * Split an icon uri into its constituent parts.
 * @example
 * splitIconName(
 *   'name1-name2-style1-style2.class1.class2?styleOpt1=val1&styleOpt2=val2',
 * )
 * // => {
 * //   dashes: ['name1', 'name2', 'style1', 'style2'],
 * //   classes: ['class1', 'class2'],
 * //   style: { styleOpt1: 'val1', styleOpt2: 'val2' }
 * // }
 */

export const splitIconName = (uri: string): SplitIconName => {
  const [base, query=''] = splitUnbracketed(uri, /\?/)
  const [dash, ...classes] = splitUnbracketed(base, SPLIT_CSS)
  const dashes = splitUnbracketed(dash, SPLIT_DASH).filter( d => d.length )
  const style  = parseAttrs(query)
  return {
    dashes, classes, style
  }
}
