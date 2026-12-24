import { reactProps } from '../utils/reactify.js'
import type { PropsObject } from '../types.js'

export const Rect = (props: PropsObject) =>
  <rect {...reactProps<SVGRectElement>(props)}/>
