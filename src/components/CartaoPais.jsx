export default function CartaoPais({nome, capital, continente, bandeira, area}) {
    return (
        <div className="cartao-pais">
            <img src={bandeira} alt={`bandeira de ${nome}`} width="160"/>
            <h2>{nome}</h2>
            <p>capital: {capital}</p>
            <p>continente: {continente}</p>
            <p>area: {area}</p>
        </div>
    );
}