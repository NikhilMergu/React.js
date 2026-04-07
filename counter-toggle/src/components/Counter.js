import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(true);

  return (
    <div style={{ marginBottom: "20px" }}>
      {visible && <h2>Count: {count}</h2>}
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Hide" : "Show"}
      </button>
    </div>
  );
}

export default Counter;