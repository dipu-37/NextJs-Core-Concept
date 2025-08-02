import React, { useState } from "react";

const Counter = () => {
  const [counter, setCounter] = useState(0);
  return (
    <div>
      <div className="text-center">{counter}</div>
      <div className="text-center">
        <button className="btn btn-secondary" onClick={() => setCounter(counter + 1)}>
          Increment
        </button>
        <button
         className="btn btn-secondary ml-2"
          onClick={() => setCounter(counter - 1)}
        >
          Decrement
        </button>
      </div>
    </div>
  );
};

export default Counter;
