import React from 'react'
import { beforeEach, afterEach, expect, test, vi } from 'vitest'
import { render } from '@testing-library/react'
import { Icon, Theme } from '@/lib/index'

let error
beforeEach(() => { error = vi.spyOn(console, 'error').mockImplementation(() => {}) })
afterEach(() => vi.restoreAllMocks())

const renderSVG = element =>
  render(element).container.querySelector('svg')

test(
  'missing icon is displayed and the error is reported once',
  () => {
    const icon = renderSVG(<Icon name="nope1.red" className="x3" type="wibble"/>)
    renderSVG(<Icon name="nope1.red"/>)
    expect(icon.querySelector('rect')).toBeInTheDocument()
    expect(icon).toHaveClass('red', 'x3', 'icon')
    expect(error).toHaveBeenCalledTimes(1)
    expect(error).toHaveBeenCalledWith(expect.stringContaining('nope1'))
  }
)

test(
  'other icons in a compound icon are still displayed',
  () => {
    const { container } = render(<Icon name="circle nope2"/>)
    expect(container.querySelectorAll('svg')).toHaveLength(2)
    expect(container.querySelector('circle')).toBeInTheDocument()
  }
)

test.each([
  ['invalid modifier', <Icon name="arrow-nope"/>],
  ['invalid type',     <Icon path="M1,2" type="nope"/>],
  ['invalid element',  <Icon name="x" library={{ icons: { x: { element: 'nope' } } }}/>],
  ['invalid fallback', <Icon name="nope3" fallback="nope4"/>],
  ['no icon',          <Icon/>],
])(
  '%s',
  (_, element) => {
    expect(renderSVG(element).querySelector('rect')).toBeInTheDocument()
    expect(error).toHaveBeenCalled()
  }
)

test(
  'custom fallback',
  () => expect(
    renderSVG(<Icon name="nope5" fallback="circle"/>).querySelector('circle')
  ).toBeInTheDocument()
)

test(
  'fallback={false} throws an error',
  () => expect(
    () => render(<Icon name="nope6" fallback={false}/>)
  ).toThrow('Badger Icon failed to render icon "nope6"')
)

test(
  'fallback can be set by the theme',
  () => expect(
    () => render(
      <Theme.Provider Icon={{ fallback: false }}>
        <Icon name="nope7"/>
      </Theme.Provider>
    )
  ).toThrow('nope7')
)
