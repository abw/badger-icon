import React from 'react'
import { Icon } from '@/lib/index'

const Component = () =>
  <div className="flex gap-2 x3">
    {/* START */}
    <Icon
      path="M32,256L992,256"
      width={1024}
      type="line"
      className="border"
    />
    <Icon
      path="M32,256L992,256"
      width={1024}
      type="line"
      className="border"
      fixedWidth
    />
    {/* END */}
  </div>

export default Component
