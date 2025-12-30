import React from "react";

function HeavyComponent() {
  console.log("HeavyComponent rendered!");

  // Simulate heavy UI (large list)
  const items = Array.from({ length: 1000 }, (_, i) => `Item ${i + 1}`);

  return (
    <div style={{ marginTop: "20px", padding: "10px", border: "1px solid gray" }}>
      <h2>Heavy Component</h2>
      <p>This simulates a heavy UI section.</p>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

// Memoize to prevent re-renders when parent updates
export default React.memo(HeavyComponent);