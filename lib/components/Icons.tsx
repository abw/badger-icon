import Icon from './Icon.js'
import { classes, splitSpace } from '../utils/index.js'
import type { IconsProps } from '../types.js'

export const Icons = ({
  names,
  className
}: IconsProps) =>
  <div className={classes('grid overlap', className)}>
    { splitSpace(names).map(
      (name, n) => <Icon key={n} name={name}/>
    )}
  </div>

export default Icons
