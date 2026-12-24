import { test, expect } from 'vitest'
import { parseAttrs, resolveIconData, splitSpace, splitUnbracketed, Library } from '@/lib/index'

test(
  'splitUnbracketed() should ignore separators in parentheses',
  () => expect(
    splitUnbracketed('a-b=var(--c, rgb(1-2))-d', /-/)
  ).toEqual(
    ['a', 'b=var(--c, rgb(1-2))', 'd']
  )
)

test(
  'CSS variable in an icon name',
  () => {
    const icon = resolveIconData('arrow-fill=var(--blue-50, red)-thin.foo', Library)
    expect(icon.name).toBe('arrow')
    expect(icon.className).toBe('foo')
    expect(icon.style).toMatchObject({ fill: 'var(--blue-50, red)', strokeWidth: '6.63%' })
  }
)

test(
  'splitSpace() should ignore spaces in parentheses',
  () => expect(
    splitSpace(' a-fill=rgb(1, 2, 3)  b ')
  ).toEqual(
    ['a-fill=rgb(1, 2, 3)', 'b']
  )
)

test(
  'parseAttrs() should ignore separators in parentheses',
  () => expect(
    parseAttrs('fill:url(data:a;b&c);stroke:red')
  ).toEqual(
    { fill: 'url(data:a;b&c)', stroke: 'red' }
  )
)
