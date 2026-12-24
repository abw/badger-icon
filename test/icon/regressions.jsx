// Tests for bugs fixed after version 1.0.4
import React from 'react'
import { test, expect, vi, afterEach } from 'vitest'
import { render } from '@testing-library/react'
import { Icon, Icons, addIcon } from '@/lib/index'

const PATH = 'M1,2L3,4'

const renderIcon = (source, props={ }) => {
  const library = { icons: { test: source } }
  const { container } = render(
    <Icon
      name="test"
      library={library}
      {...props}
    />
  )
  return container.querySelector('svg')
}

const renderSVG = element =>
  render(element).container.querySelector('svg')

afterEach(() => vi.restoreAllMocks())

// Icon definitions

test(
  'whitespace after the element name, as per the addIcon() documentation',
  () => {
    addIcon('vertical-line', 'line: 256,48 256,464')
    const line = renderSVG(<Icon name="vertical-line"/>).querySelector('line')
    expect(line).toHaveAttribute('x1', '256')
    expect(line).toHaveAttribute('y1', '48')
    expect(line).toHaveAttribute('x2', '256')
    expect(line).toHaveAttribute('y2', '464')
  }
)

test(
  'path data containing newlines',
  () => expect(
    renderIcon('path:M1,1\nL2,2').querySelector('path')
  ).toHaveAttribute('d', 'M1,1\nL2,2')
)

test(
  'type prefix on path data',
  () => {
    const path = renderIcon(`line-thicker:${PATH}`).querySelector('path')
    expect(path).toHaveAttribute('d', PATH)
    expect(path).toHaveStyle({ fill: 'none', strokeWidth: '13.26%' })
  }
)

test(
  'line element',
  () => expect(
    renderIcon('line:1 2 3 4').querySelector('line')
  ).toHaveAttribute('y2', '4')
)

test(
  'path with style, className and transform',
  () => {
    const icon = renderIcon({
      path: PATH,
      style: 'stroke-width:6%',
      className: 'foo',
      transform: 'right'
    })
    expect(icon).toHaveStyle({ strokeWidth: '6%' })
    expect(icon).toHaveClass('foo', 'icon')
    expect(icon.innerHTML).toContain('rotate(90 0 0)')
  }
)

test(
  'null type does not apply any styles',
  () => expect(
    renderIcon({ type: null, svg: '<b/>' })
  ).not.toHaveAttribute('style')
)

test(
  'rect element dimensions are not used for the viewBox',
  () => {
    const icon = renderIcon({ element: 'rect', x: 1, y: 2, width: 30, height: 40 })
    expect(icon).toHaveAttribute('viewBox', '0 0 512 512')
    expect(icon.querySelector('rect')).toHaveAttribute('width', '30')
  }
)

test(
  'array property with unexpanded items',
  () => {
    const icon = renderIcon({
      width: 24,
      height: 24,
      array: [
        { path: PATH, modifiers: 'thin', style: 'fill:red' },
        'circle:1 2 3'
      ]
    })
    expect(icon).toHaveAttribute('viewBox', '0 0 24 24')
    expect(icon.querySelector('path')).toHaveStyle({ strokeWidth: '6.63%' })
    expect(icon.querySelector('path').getAttribute('style')).toContain('fill: red')
    expect(icon.querySelector('circle')).toHaveAttribute('r', '3')
  }
)

test(
  'transform modifiers on an element',
  () => {
    const icon = renderIcon({ width: 20, height: 10, array: ['rect-right:1 2 3 4'] })
    expect(icon.querySelector('rect')).not.toHaveAttribute('transform')
    expect(icon.innerHTML).toContain('translate(10 5)')
    expect(icon.innerHTML).toContain('rotate(90 0 0)')
  }
)

test(
  'SVG attributes are converted to React properties',
  () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    const path = renderIcon({
      element: 'path',
      d: PATH,
      class: 'foo',
      'fill-rule': 'evenodd',
      style: 'stroke-width:2;--draw-time:2s'
    }).querySelector('path')
    expect(path).toHaveAttribute('fill-rule', 'evenodd')
    expect(path).toHaveClass('foo')
    expect(path).toHaveStyle({ strokeWidth: '2' })
    expect(path.style.getPropertyValue('--draw-time')).toBe('2s')
    expect(error).not.toHaveBeenCalled()
  }
)

test(
  'multiple modifiers for an element',
  () => {
    const rect = renderIcon([
      { rect: '1 2 3 4', modifiers: 'thinner-bevel-stroke=red' }
    ]).querySelector('rect')
    expect(rect).toHaveStyle({ strokeWidth: '4.42%', strokeLinejoin: 'bevel' })
    expect(rect.getAttribute('style')).toContain('stroke: red')
  }
)

// Icon names

test(
  'kebab case style in name query overrides the type',
  () => expect(
    renderIcon(PATH, { name: 'test?stroke-width=3', type: 'line' })
  ).toHaveStyle({ strokeWidth: '3' })
)

test(
  'value containing a separator',
  () => expect(
    renderIcon(PATH, { style: 'fill:url(http://foo.bar/#baz)' }).getAttribute('style')
  ).toContain('http://foo.bar/#baz')
)

test(
  'whitespace around the name',
  () => expect(renderIcon(PATH, { name: ' test ' })).toBeInTheDocument()
)

test(
  'fractional rotation',
  () => expect(
    renderIcon(PATH, { name: 'test-rotate=22.5' }).innerHTML
  ).toContain('rotate(22.5 0 0)')
)

test(
  'strokewidth without a value',
  () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(
      () => renderIcon(PATH, { name: 'test-strokewidth', fallback: false })
    ).toThrow(/A value is required for strokewidth/)
  }
)

// Icon properties

test(
  'properties are merged with the icon data',
  () => {
    const icon = renderIcon(
      { body: PATH, className: 'foo', style: { opacity: 0.5, fill: 'red' }, transform: 'right' },
      { className: 'bar', style: { opacity: 1 }, transform: 'down' }
    )
    expect(icon).toHaveClass('foo', 'bar')
    expect(icon).toHaveStyle({ opacity: '1' })
    expect(icon.getAttribute('style')).toContain('fill: red')
    expect(icon.innerHTML).toContain('rotate(270 0 0)')
  }
)

test(
  'explicit type overrides icon data',
  () => expect(
    renderIcon({ path: PATH, type: 'fill' }, { type: 'line' })
  ).toHaveStyle({ fill: 'none' })
)

test(
  'undefined properties do not mask defaults',
  () => {
    const icon = renderIcon(PATH, { type: undefined, width: undefined })
    expect(icon.getAttribute('style')).toMatch(/fill: currentcolor/i)
    expect(icon).toHaveAttribute('viewBox', '0 0 512 512')
  }
)

test(
  'transform property that is explicitly disabled',
  () => expect(
    renderIcon(PATH, { transform: { flipX: false, flipY: true } }).innerHTML
  ).toContain('scale(1, -1)')
)

test(
  'path with a transform in the type',
  () => expect(
    renderSVG(<Icon path={PATH} type="line-right"/>).innerHTML
  ).toContain('rotate(90 0 0)')
)

test(
  'path does not add invalid attributes',
  () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    const path = renderSVG(<Icon path={PATH} fixedWidth/>).querySelector('path')
    expect(path.getAttributeNames()).toEqual(['d'])
    expect(error).not.toHaveBeenCalled()
  }
)

test(
  'body property',
  () => expect(
    renderSVG(<Icon body="circle:1 2 3"/>).querySelector('circle')
  ).toHaveAttribute('r', '3')
)

test(
  'transform is centred on a viewBox with an offset',
  () => {
    const icon = renderSVG(
      <Icon
        path={PATH}
        minx={-10}
        miny={-10}
        size={20}
        transform="right"
      />
    )
    expect(icon).toHaveAttribute('viewBox', '-10 -10 20 20')
    expect(icon.querySelector('g')).toHaveAttribute('transform', 'translate(0 0)')
  }
)

// Multiple icons

test(
  'Icons without a className',
  () => {
    const { container } = render(<Icons names="check cross"/>)
    expect(container.firstChild).toHaveAttribute('class', 'grid overlap')
  }
)

test(
  'repeated names do not cause duplicate keys',
  () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    render(<Icon name="check check"/>)
    render(<Icons names="check check"/>)
    expect(error).not.toHaveBeenCalled()
  }
)
