import { useState } from "react";
import "./App.css";

function App() {
  const [nomeUsuario, setNomeUsuario] = useState("");
  const [estaLogado, setEstaLogado] = useState(false);

  const [erro, setErro] = useState("");

  const handleEntrar = () => {
    setErro("");

    if (nomeUsuario.trim() === "") {
      setErro("O nome é obrigatorio para acessar")
      return;
    }

    setEstaLogado(true);
  };

  const handleSair = () => {
    setEstaLogado(false);

    setNomeUsuario("");

    setErro("");
  };
  return (
    <>
      <h1>Boas-Vindas</h1>
      <div style={{ padding: "20px" }}>
        {estaLogado ? (
          <div>
            <h2>Bem-vindo(a), {nomeUsuario}!</h2>
            <button
              onClick={handleSair}
              style={{
                padding: "10px 20px",
                backgroundColor: "#dc3545",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              Sair
            </button>
          </div>
        ) : (
          <div>
            <p>Digite seu nome para continuar: </p>

            <input
              type="text"
              value={nomeUsuario}
              onChange={(e) => setNomeUsuario(e.target.value)}
              placeholder="Seu nome"
              style={{
                padding: "8px",
                marginRight: "10px",
                border: erro ? "1px solid red" : "1px solid #ccc",
              }}
            ></input>

            <button
              onClick={handleEntrar}
              style={{
                padding: "10px 20px",
                backgroundColor: "#007bff",
                color: "white",
                border: "nome",
                cursor: "pointer",
              }}
            >
              Entrar
            </button>

            {erro && <p style={{ color: "red", marginTop: "10px" }}>{erro};</p>}
          </div>
        )}
      </div>
    </>
  );
}

export default App;
