import { reactProps } from '../utils/reactify.js'
import type { PropsObject } from '../types.js'

export const Line = (props: PropsObject) =>
  <line {...reactProps<SVGLineElement>(props)}/>
