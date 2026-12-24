import React from 'react'
import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Icon } from '@/lib/index'

test(
  'icons are hidden by default',
  () => {
    const { container } = render(<Icon name="check"/>)
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.queryByRole('img')).toBeNull()
  }
)

test(
  'title',
  () => {
    render(<Icon name="check" title="Done"/>)
    const icon = screen.getByRole('img', { name: 'Done' })
    expect(icon.querySelector('title')).toHaveTextContent('Done')
    expect(icon).not.toHaveAttribute('aria-hidden')
  }
)

test(
  'aria-label',
  () => {
    render(<Icon path="M1,2L3,4" aria-label="Line"/>)
    const icon = screen.getByRole('img', { name: 'Line' })
    expect(icon.querySelector('title')).toBeNull()
  }
)

test(
  'aria-labelledby',
  () => {
    render(<><b id="foo">Foo</b><Icon name="check" aria-labelledby="foo"/></>)
    expect(screen.getByRole('img', { name: 'Foo' })).toBeInTheDocument()
  }
)

test(
  'a compound icon is a single image',
  () => {
    render(<Icon name="square check" title="Done"/>)
    const icon = screen.getByRole('img', { name: 'Done' })
    expect(icon).toHaveClass('icons')
    expect(icon.querySelectorAll('svg[aria-hidden=true]')).toHaveLength(2)
    expect(icon.querySelector('title')).toBeNull()
  }
)

test(
  'fixedWidth',
  () => {
    const { container } = render(<><Icon name="check" fixedWidth/><Icon name="square check" fixedWidth/></>)
    expect(container.querySelector('svg')).toHaveClass('icon', 'fixed-width')
    expect(container.querySelector('.icons')).toHaveClass('fixed-width')
  }
)
