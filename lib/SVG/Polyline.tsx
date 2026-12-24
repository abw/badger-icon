import { reactProps } from '../utils/reactify.js'
import type { PropsObject } from '../types.js'

export const Polyline = (props: PropsObject) =>
  <polyline {...reactProps<SVGPolylineElement>(props)}/>
