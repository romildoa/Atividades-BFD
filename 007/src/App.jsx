import { useState } from "react";
import "./App.css";

const CounterApp = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div className="counter-container">
      <h1 className="counter-title">Contador de Cliques</h1>

      <div className="count-display">{count}</div>

      <button className="counter-button" onClick={handleClick}>
        Clique em Mim!
      </button>
    </div>
  );
};

export default CounterApp;
