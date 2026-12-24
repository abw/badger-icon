import { Body } from './Body.js'
import { reactProps } from '../utils/reactify.js'
import type { IconBody, IconFrame, PropsObject } from '../types.js'

export type ArrayProps = PropsObject & {
  items?: IconBody[],
  frame?: IconFrame
}

export const Array = ({ items=[], frame, ...props }: ArrayProps) =>
  <g {...reactProps<SVGGElement>(props)}>
    { items.map(
      (body, n) =>
        <Body
          key={n}
          body={body}
          frame={frame}
        />
    )}
  </g>
