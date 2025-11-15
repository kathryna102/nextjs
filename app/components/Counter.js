"use client";
import { useState } from "react";

export default function Counter({ increment, color }) {
  const [count, setCount] = useState(0);

  function handleClick() {
    const newValue = count + increment;
    if (newValue > 10) {
      setCount(0);
    } else {
      setCount(newValue);
    }
  }

  return (
    <div style={{ marginBottom: "20px" }}>
      <p>Count: {count}</p>
      <button
        onClick={handleClick}
        style={{ backgroundColor: color, padding: "10px", border: "none" }}
      >
        +{increment}
      </button>
    </div>
  );
}