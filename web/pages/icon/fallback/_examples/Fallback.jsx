import React from 'react'
import { Icon } from '@/lib/index'

const Component = () =>
  <div className="flex gap-2 x3">
    {/* START */}
    <Icon name="no-such-icon"/>
    <Icon name="no-such-icon.red.fgc-50" fallback="ban"/>
    {/* END */}
  </div>

export default Component
