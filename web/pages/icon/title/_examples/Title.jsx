import React from 'react'
import { Icon } from '@/lib/index'

const Component = () =>
  <div className="flex gap-2 x3">
    {/* START */}
    <Icon name="trash" title="Delete"/>
    <Icon name="circle check-shrink=6" aria-label="Completed"/>
    {/* END */}
  </div>

export default Component
