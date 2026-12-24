import type { ReactNode } from 'react'
import type { IconFrame, TransformObject } from '../types.js'

export type TransformProps = IconFrame & {
  transform: TransformObject,
  children: ReactNode
}

export function Transform({
  minx=0,
  miny=0,
  width,
  height,
  transform,
  children
}: TransformProps) {
  // The centre of the viewBox is the origin for scaling and rotating
  const cx = minx + width / 2
  const cy = miny + height / 2
  const tx = transform.x * width  / 16
  const ty = transform.y * height / 16
  const sx = transform.size / 16 * (transform.flipX ? -1 : 1) * transform.scaleX
  const sy = transform.size / 16 * (transform.flipY ? -1 : 1) * transform.scaleY
  const rt = transform.rotate

  return (
    <g transform={`translate(${cx} ${cy})`}>
      <g transform={`translate(${tx}, ${ty}) scale(${sx}, ${sy}) rotate(${rt} 0 0)`}>
        <g transform={`translate(${-cx} ${-cy})`}>
          {children}
        </g>
      </g>
    </g>
  )
}

export default Transform
