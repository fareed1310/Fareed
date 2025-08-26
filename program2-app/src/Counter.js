import React, { useState } from 'react';
const Counter = () => {
  const [count, setCount] = useState(0);
  const handleIncrement = () => {
    setCount(prevCount => prevCount + 1);
  };
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>React Counter Using Functional Component</h2>
      <p style={{ fontSize: '24px' }}>Count: {count}</p>
      <button
        onClick={handleIncrement}
        style={{
          padding: '10px 20px',
          fontSize: '18px',
          cursor: 'pointer',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
        }}>
        Increment
      </button>
    </div>
  );
};
export default Counter;
