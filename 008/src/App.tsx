import React, { useState, useMemo } from "react";
import "./App.css";

interface Participante {
  id: string;
  nome: string;
  idade: number;
}

type FiltroTipo = "Todos" | "Maiores" | "Menores";

const App: React.FC = () => {
  const [participantes, setParticipantes] = useState<Participante[]>([]);

  const [nome, setNome] = useState<string>("");
  const [idade, setIdade] = useState<number | "">("");

  const [filtro, setFiltro] = useState<FiltroTipo>("Todos");
  const handleAdicionar = (e: React.FormEvent) => {
    e.preventDefault();

    if (!nome.trim() || typeof idade !== "number" || idade <= 0) {
      alert("Por favor, preencha o nome e uma idade válida.");
      return;
    }

    const novoParticipante: Participante = {
      id: crypto.randomUUID(),
      nome: nome.trim(),
      idade: idade,
    };

    setParticipantes((prev) => [...prev, novoParticipante]);

    handleLimparFormulario();
  };

  const handleRemover = (id: string) => {
    setParticipantes((prev) => prev.filter((p) => p.id !== id));
  };

  const handleLimparFormulario = () => {
    setNome("");
    setIdade("");
  };

  const participantesFiltrados = useMemo(() => {
    switch (filtro) {
      case "Maiores":
        return participantes.filter((p) => p.idade >= 18);
      case "Menores":
        return participantes.filter((p) => p.idade < 18);
      case "Todos":
      default:
        return participantes;
    }
  }, [participantes, filtro]);

  const totalParticipantes = participantes.length;
  const totalMaioresIdade = useMemo(
    () => participantes.filter((p) => p.idade >= 18).length,
    [participantes]
  );
  const totalMenoresIdade = totalParticipantes - totalMaioresIdade;

  return (
    <div className="container">
      <h1 className="titulo">Cadastro de Participantes</h1>

      <form onSubmit={handleAdicionar} className="formulario-card">
        <h2>Novo Participante</h2>
        <div className="campo-grupo">
          <label htmlFor="nome">Nome:</label>
          <input
            id="nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>
        <div className="campo-grupo">
          <label htmlFor="idade">Idade:</label>
          <input
            id="idade"
            type="number"
            min="1"
            value={idade}
            onChange={(e) => setIdade(parseInt(e.target.value) || "")}
            required
          />
        </div>
        <div className="botoes-form">
          <button type="submit" className="botao-primario">
            Adicionar
          </button>
          <button
            type="button"
            onClick={handleLimparFormulario}
            className="botao-secundario"
          >
            Limpar
          </button>
        </div>
      </form>

      <div className="contadores">
        <div className="contador-item">
          Total de Participantes:{" "}
          <span className="badge azul">{totalParticipantes}</span>
        </div>
        <div className="contador-item">
          Maiores de Idade:{" "}
          <span className="badge verde">{totalMaioresIdade}</span>
        </div>
        <div className="contador-item">
          Menores de Idade:{" "}
          <span className="badge amarelo">{totalMenoresIdade}</span>
        </div>
      </div>

      <div className="filtro-card">
        <h3>Filtrar Lista</h3>
        <div className="botoes-filtro">
          <button
            onClick={() => setFiltro("Todos")}
            className={`botao-filtro ${filtro === "Todos" ? "ativo" : ""}`}
          >
            Todas ({totalParticipantes})
          </button>
          <button
            onClick={() => setFiltro("Maiores")}
            className={`botao-filtro ${filtro === "Maiores" ? "ativo" : ""}`}
          >
            Maiores ({totalMaioresIdade})
          </button>
          <button
            onClick={() => setFiltro("Menores")}
            className={`botao-filtro ${filtro === "Menores" ? "ativo" : ""}`}
          >
            Menores ({totalMenoresIdade})
          </button>
        </div>
      </div>

      <div className="lista-card">
        <h2>
          Lista ({participantesFiltrados.length} {filtro})
        </h2>
        {participantes.length === 0 ? (
          <p className="lista-vazia">Nenhum participante cadastrado ainda.</p>
        ) : participantesFiltrados.length === 0 ? (
          <p className="lista-vazia">
            Nenhum participante encontrado com o filtro "{filtro}".
          </p>
        ) : (
          <ul className="lista-participantes">
            {participantesFiltrados.map((p) => (
              <li key={p.id} className="participante-item">
                <div className="participante-info">
                  <span className="participante-nome">{p.nome}</span>
                  <span className="participante-idade">({p.idade} anos)</span>
                </div>

                {p.idade >= 18 ? (
                  <span className="badge maior-idade">Maior de Idade</span>
                ) : (
                  <span className="badge menor-idade">Menor de Idade</span>
                )}

                <button
                  onClick={() => handleRemover(p.id)}
                  className="botao-remover"
                  title="Remover Participante"
                >
                  &times;
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default App;
