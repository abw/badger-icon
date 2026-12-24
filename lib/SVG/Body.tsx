import { Circle    } from './Circle.js'
import { Ellipse   } from './Ellipse.js'
import { Line      } from './Line.js'
import { Path      } from './Path.js'
import { Polygon   } from './Polygon.js'
import { Polyline  } from './Polyline.js'
import { Rect      } from './Rect.js'
import { SVG       } from './SVG.js'
import { Array     } from './Array.js'
import { Transform } from './Transform.js'
import { ARRAY, DEFAULT_ICON_HEIGHT, DEFAULT_ICON_WIDTH } from '../constants.js'
import { fail, isObject, isString } from '@abw/badger-utils'
import type { IconBody, IconFrame, PropsObject, SVGElementComponent, TransformObject } from '../types.js'

const elements: { [key: string]: SVGElementComponent } = {
  array:    Array,
  circle:   Circle,
  ellipse:  Ellipse,
  line:     Line,
  path:     Path,
  polygon:  Polygon,
  polyline: Polyline,
  rect:     Rect,
  svg:      SVG,
}

const defaultFrame: IconFrame = {
  width:  DEFAULT_ICON_WIDTH,
  height: DEFAULT_ICON_HEIGHT
}

export type BodyProps = PropsObject & {
  path?: string,
  body?: IconBody | string,   // a string is raw SVG markup
  frame?: IconFrame           // viewBox dimensions, used to apply transforms
}

export const Body = ({
  path,
  body,
  frame=defaultFrame,
  ...props
}: BodyProps) => {
  if (path) {
    return <Path {...props} d={path}/>
  }
  if (isString(body)) {
    return <SVG svg={body}/>
  }
  if (! isObject(body)) {
    fail(`Don't know how to handle body: ${body}`)
  }

  const { element, transform, ...attrs } = body
  const Element = elements[element]
  if (! Element) {
    fail(`Invalid element type: ${element} => `, JSON.stringify(body))
  }

  // only an array needs the frame, to pass on to the elements it contains
  if (element === ARRAY) {
    attrs.frame = frame
  }

  // A transform generated from modifiers is an object, but it's also possible
  // for an element to have a regular SVG transform attribute, e.g. rotate(45)
  return isObject(transform)
    ? <Transform
        {...frame}
        transform={transform as TransformObject}
      >
        <Element {...attrs}/>
      </Transform>
    : <Element
        {...attrs}
        transform={transform}
      />
}

export default Body
