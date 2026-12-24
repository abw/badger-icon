import Library      from '../Library.js'
import SVGIcon      from '../SVG/Icon.js'
import { Themed }   from '../Theme.js'
import { fail }     from '@abw/badger-utils'
import { FIXED_WIDTH } from '../constants.js'
import {
  accessibleProps, classes, prepareIconProps, resolveIcon, splitSpace, withFallback
} from '../utils/index.js'
import type { IconProps } from '../types.js'

export const Icon = ({
  name,
  iconsClass='icons',
  library=Library,
  fallback,
  ...props
}: IconProps) => {
  const names = splitSpace(name)

  if (! names.length) {
    const icon = withFallback(
      () => props.path || props.body
        ? prepareIconProps(props)
        : fail('Badger Icon requires a name, path or body'),
      { fallback, library, props }
    )
    return <SVGIcon {...icon}/>
  }

  // If there are multiple icons then it's the element around them that has the
  // title, etc., and not the individual icons
  const {
    title,
    'aria-label': label,
    'aria-labelledby': labelledBy,
    ...partProps
  } = props
  const iconProps = names.length === 1
    ? props
    : partProps

  const icons = names.map(
    name => withFallback(
      () => resolveIcon(name, library, iconProps),
      { name, fallback, library, props: iconProps }
    )
  )

  return icons.length === 1
    ? <SVGIcon {...icons[0]}/>
    : <div
        className={classes(iconsClass, props.className, { [FIXED_WIDTH]: props.fixedWidth })}
        title={title}
        {...accessibleProps({ title, label, labelledBy })}
      >
        { icons.map(
          (icon, n) =>
            <SVGIcon
              key={n}
              {...icon}
            />
        )}
      </div>
}

export default Themed(Icon, 'Icon')
