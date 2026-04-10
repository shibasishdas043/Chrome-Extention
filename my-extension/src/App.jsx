import React from 'react'
import './index.css'
import { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="w-72 p-4 bg-white text-center">
      <h1 className="text-xl font-bold text-blue-600">My Extension</h1>
      <p className="text-gray-500 mt-2">Count: {count}</p>
      <button
        onClick={() => setCount(count + 1)}
        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Click Me
      </button>
    </div>
  );
}

export default App