import { reactProps } from '../utils/reactify.js'
import type { PropsObject } from '../types.js'

export const Ellipse = (props: PropsObject) =>
  <ellipse {...reactProps<SVGEllipseElement>(props)}/>
