import React, { useState } from 'react'

import './index.less'

export const ReactComponent: React.FC = () => {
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
