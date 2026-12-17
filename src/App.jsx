import { useState, useEffect } from "react";
import CartaoPais from "./components/CartaoPais.jsx";

const URL_PAISES = "https://raw.githubusercontent.com/mledoze/countries/v4.1.1/countries.json";

function semAcento(texto){
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}


export default function App() {
  const [paises, setPaises] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [busca, setBusca] = useState("");                         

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
          continente: p.region,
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
    semAcento(p.nome).includes(semAcento(busca))
  );

  

  return (
    <>
      <h1>Explorador de Países</h1>

      <input                                                       
        placeholder="Buscar país..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      <p>Países encontrados: {paisesFiltrados.length} </p>
      {carregando ? <p>Carregando...</p> : null}
      {erro ? <p style={{ color: "red" }}>{erro}</p> : null}
      {!carregando && paisesFiltrados.length === 0 ? <p>Nenhum país encontrado</p> : null}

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
    </>
  );
}