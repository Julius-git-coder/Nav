import React, { useState } from "react";

const Caffeine = () => {



  const [fruits, setFruits] = useState(["Apple", "Banana"]);

  const addFruit = () => {
    // ✅ Equivalent to push but React-friendly
    setFruits(prevFruits => [...prevFruits, "Orange","mango"]);
  };

  return (
    <div>
      <h2>My Fruits</h2>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
      <button onClick={addFruit}>Add Orange</button>
      <h1>Hello</h1>
    </div>
  );
}


export default Caffeine;
