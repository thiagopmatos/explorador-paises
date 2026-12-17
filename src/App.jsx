import { useState, useEffect } from "react";
import CartaoPais from "./components/CartaoPais.jsx";

const URL_PAISES = "https://raw.githubusercontent.com/mledoze/countries/v4.1.1/countries.json";

export default function App() {
  const [paises, setPaises] = useState([]);          // começa como lista vazia
  const [carregando, setCarregando] = useState(true);  // começa carregando
  const [erro, setErro] = useState("");              // começa sem erro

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

  return (
    <>
      <h1>Explorador de Países</h1>
      {carregando && <p>Carregando...</p>}
      {erro && <p style={{ color: "red" }}>{erro}</p>}

      {paises.map((p) => (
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