import { useState, useEffect } from "react";
import CartaoPais from "./components/CartaoPais.jsx";

const URL_PAISES = "https://raw.githubusercontent.com/mledoze/countries/v4.1.1/countries.json";

const CONTINENTES = {
  Africa: "África",
  Americas: "Américas",
  Antarctic: "Antártida",
  Asia: "Ásia",
  Europe: "Europa",
  Oceania: "Oceania",
};

function semAcento(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
  

export default function App() {
  const [paises, setPaises] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");
  const [continente, setContinente] = useState("");

  function limparFiltros() {
    setBusca("");
    setContinente("");
  }

  useEffect(() => {
    async function buscarPaises() {
      try {
        const resposta = await fetch(URL_PAISES);

        if (!resposta.ok) {
          throw new Error("Erro ao buscar países");
        }

        const dados = await resposta.json();
        const lista = dados.map((p) => ({
          codigo: p.cca2,
          nome: p.translations.por.common,
          capital: p.capital[0],
          continente: CONTINENTES[p.region],
          area: p.area,
          bandeira: `https://flagcdn.com/w320/${p.cca2.toLowerCase()}.png`,
        }));
        setPaises(lista);
      } catch {
        setErro("Não foi possível carregar os países.");
      } finally {
        setCarregando(false);
      }
    }

    buscarPaises();
  }, []);

  const paisesFiltrados = paises.filter((p) =>
    semAcento(p.nome).includes(semAcento(busca)) &&
    (continente === "" || p.continente === continente)
  );

   return (
    <main className="container">
      <h1>Explorador de Países</h1>

      <div className="filtros">
        <input
          placeholder="Buscar país..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />

        <select value={continente} onChange={(e) => setContinente(e.target.value)}>
          <option value="">Todos os continentes</option>
          <option value="África">África</option>
          <option value="Américas">Américas</option>
          <option value="Antártida">Antártida</option>
          <option value="Ásia">Ásia</option>
          <option value="Europa">Europa</option>
          <option value="Oceania">Oceania</option>
        </select>

        <button onClick={limparFiltros}>Limpar filtros</button>
      </div>

      <p>Países encontrados: {paisesFiltrados.length}</p>

      {carregando ? <p>Carregando...</p> : null}
      {erro ? <p style={{ color: "red" }}>{erro}</p> : null}
      {!carregando && paisesFiltrados.length === 0 ? <p>Nenhum país encontrado</p> : null}

      <div className="grade">
        {paisesFiltrados.map((p) => (
          <CartaoPais
            key={p.codigo}
            nome={p.nome}
            capital={p.capital}
            continente={p.continente}
            bandeira={p.bandeira}
            area={p.area}
          />
        ))}
      </div>
    </main>
  );
}