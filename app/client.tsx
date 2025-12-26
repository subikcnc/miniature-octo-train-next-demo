'use client'

import React, { useState } from 'react'

const Counter = () => {
  const [count, setCount] = useState(0)

  const handleIncrement = () => {
    setCount(prev => prev + 1)
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '2rem', width: '100%' }}>
      <h1>Count: {count}</h1>
      <button
        onClick={handleIncrement}
        style={{
          padding: '0.5rem 1rem',
          fontSize: '1rem',
          cursor: 'pointer',
          borderRadius: '5px',
        }}
      >
        Increment
      </button>
    </div>
  )
}

export default Counter
