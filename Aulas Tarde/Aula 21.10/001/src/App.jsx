import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tempo, setTempo] = useState(0);
  const [rodando, setRodando] = useState(false);

  useEffect(() => {
    let intervalo = null;

    if (rodando) {
      intervalo = setInterval(() => {
        setTempo((prevTempo) => prevTempo + 10);
      }, 10);
    } else {
      clearInterval(intervalo);
    }

    return () => clearInterval(intervalo);
  }, [rodando]);

  const iniciar = () => setRodando(true);
  const pausar = () => setRodando(false);
  const zerar = () => {
    setRodando(false);
    setTempo(0);
  };

  const minutos = Math.floor(
    ((tempo / 60000) % 60).toString().padStart(2, "0")
  );
  const segundos = Math.floor(
    ((tempo / 1000) % 60).toString().padStart(2, "0")
  );
  const milissegundos = (tempo % 1000).toString().padStart(3, "0");

  return (
    <>
      {/* <h1>Contador com incremento personalizado</h1>
      <div className="card">
        
        <button onClick={() => setCount((count) => count + 1)}>
          incremento {count}||
        </button>
        
        <button onClick={() => setCount((count) => count - 1)}>
            decremento
        </button>
      </div> */}

      <div style={{ textAlign: "center", fontFamily: "monospace" }}>
        <h1>Cronometro</h1>
        <div style={{ fontSize: "4em", margin: "20px 0" }}>
          {minutos}:{segundos}:{milissegundos}
        </div>

        <div>
          {!rodando ? (
            <button
              onClick={iniciar}
              style={{ padding: "10px 20px", marginRight: "10px" }}
            >
              Iniciar
            </button>
          ) : (
            <button
              onClick={pausar}
              style={{ padding: "10px 20px", marginRight: "10px" }}
            >
              Pausar
            </button>
          )}
          <button onClick={zerar} style={{ padding: "10px 20px" }}>
            Zerar
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
