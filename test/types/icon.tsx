// These are checked by `pnpm typecheck` rather than being run by vitest.  An
// unused @ts-expect-error is an error.
import { Icon, Icons, addIcon } from '@/lib/index'
import type { IconLibrary, IconProps } from '@/lib/index'

const library: IconLibrary = {
  icons: {
    foo: 'M1,2L3,4',
    bar: { path: 'M1,2L3,4', type: null, width: 24 },
    baz: ['circle:1 2 3', { rect: '1 2 3 4' }]
  }
}

const props: IconProps = { name: 'arrow-right' }

export const valid = [
  <Icon {...props}/>,
  <Icon name="arrow"/>,
  <Icon name="anything-else.foo?fill=red" library={library}/>,
  <Icon name={['square', 'check-shrink=6']} className="foo"/>,
  <Icon name="arrow" style="fill:red" transform="right"/>,
  <Icon name="arrow" style={{ fill: 'red' }} transform={{ rotate: 45 }}/>,
  <Icon name="arrow" onClick={e => e.currentTarget.viewBox}/>,
  <Icon path="M1,2L3,4" size={24} type="line-thin"/>,
  <Icon name="arrow" title="Next" aria-label="Next page" fixedWidth/>,
  <Icon name="arrow" fallback="circle"/>,
  <Icon name="arrow" fallback={false}/>,
  <Icons names="square check"/>,
]

export const invalid = [
  // @ts-expect-error: name must be a string or array
  <Icon name={42}/>,
  // @ts-expect-error: unknown property
  <Icon name="arrow" wibble="wobble"/>,
  // @ts-expect-error: size is a number
  <Icon path="M1,2L3,4" size="large"/>,
  // @ts-expect-error: names is required
  <Icons/>,
]

// @ts-expect-error: invalid icon source
addIcon('foo', 42)
