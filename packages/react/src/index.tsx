import React, { useState } from 'react'
import type { ReactElement } from 'react'

import './index.less'

export function ReactComponent(): ReactElement {
  const [count, setCount] = useState(0)
  return (
    <div>
      React Component
      <button className='test-button' onClick={() => setCount(count + 1)}>
        Click me
      </button>
      <p>Count: {count}</p>
    </div>
  )
}
