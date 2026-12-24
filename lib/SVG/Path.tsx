import { reactProps } from '../utils/reactify.js'
import type { PropsObject } from '../types.js'

export const Path = (props: PropsObject) =>
  <path {...reactProps<SVGPathElement>(props)}/>
