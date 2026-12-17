export default function CartaoPais({ nome, capital, continente, bandeira, area }) {
  return (
    <div className="cartao-pais">
      <img src={bandeira} alt={`Bandeira de ${nome}`} loading="lazy" />
      <h2>{nome}</h2>
      <p>Capital: {capital}</p>
      <p>Continente: {continente}</p>
      <p>Área: {area.toLocaleString("pt-BR")} km²</p>
    </div>
  );
}