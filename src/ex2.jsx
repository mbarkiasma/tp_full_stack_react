import { useState } from "react";

function Exercice2() {
  const [count, setCount] = useState(0);

  const incrementer = () => setCount(count + 1);
  const decrementer = () => setCount(count - 1);

  return (
    <div>
      <h3>Compteur : {count}</h3>
      <button onClick={incrementer}>➕ Incrémenter</button>
      <button onClick={decrementer} style={{ marginLeft: "10px" }}>
        ➖ Décrémenter
      </button>
    </div>
  );
}

export default Exercice2;
