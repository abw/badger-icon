import { Body } from './Body.js'
import { Transform } from './Transform.js'
import { reactifyStyle } from '../utils/reactify.js'
import { accessibleProps } from '../utils/accessible.js'
import { classes } from '../utils/classes.js'
import { DEFAULT_ICON_HEIGHT, DEFAULT_ICON_WIDTH, FIXED_WIDTH } from '../constants.js'
import type { SVGIconProps } from '../types.js'

export const SVGIcon = ({
  onClick,
  minx=0,
  miny=0,
  width=DEFAULT_ICON_WIDTH,
  height=DEFAULT_ICON_HEIGHT,
  style,
  transform,
  className,
  fixedWidth,
  title,
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...props
}: SVGIconProps) => {
  const frame = { minx, miny, width, height }
  const body  = <Body {...props} frame={frame}/>
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      {...accessibleProps({ title, label, labelledBy })}
      focusable="false"
      viewBox={`${minx} ${miny} ${width} ${height}`}
      className={classes(className, 'icon', { [FIXED_WIDTH]: fixedWidth })}
      style={reactifyStyle(style)}
      onClick={onClick}
    >
      { Boolean(title) && <title>{title}</title> }
      { transform
        ? <Transform
            {...frame}
            transform={transform}
          >
            {body}
          </Transform>
        : body
      }
    </svg>
  )
}

export default SVGIcon
