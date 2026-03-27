import React, { useState } from 'react';

export default function FunctionCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h2>Function Component Counter</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>+1</button>{' '}
      <button onClick={() => setCount((c) => c - 1)}>-1</button>{' '}
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}
