import { reactProps } from '../utils/reactify.js'
import type { PropsObject } from '../types.js'

export const Polygon = (props: PropsObject) =>
  <polygon {...reactProps<SVGPolygonElement>(props)}/>
