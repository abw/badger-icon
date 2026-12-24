import { reactProps } from '../utils/reactify.js'
import type { PropsObject } from '../types.js'

export const Circle = (props: PropsObject) =>
  <circle {...reactProps<SVGCircleElement>(props)}/>
