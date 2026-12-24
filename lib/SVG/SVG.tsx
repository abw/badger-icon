import { reactProps } from '../utils/reactify.js'
import type { PropsObject } from '../types.js'

export type SVGProps = PropsObject & {
  svg?: string      // raw SVG markup
}

export const SVG = ({ svg='', ...props }: SVGProps) =>
  <g
    {...reactProps<SVGGElement>(props)}
    dangerouslySetInnerHTML={{ __html: svg }}
  />
