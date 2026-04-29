import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h2>Counter App</h2>

      <h1>{count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>

      <button onClick={() => setCount(count * 2)}>
        Multiply by 2
      </button>

      <button onClick={() => setCount(0)}>
        Reset
      </button>

    </div>
  );
}

export default Counter;