# 🌍 Explorador de Países

Aplicação web que lista os 250 países do mundo, com bandeira, capital, continente e área, com busca por nome e filtro por continente.

🔗 **Acesse:** https://explorador-paises-coral.vercel.app

## Funcionalidades

- Lista de países com bandeira, capital, continente e área
- Busca por nome, sem diferenciar maiúsculas, minúsculas e acentos ("japao" encontra "Japão")
- Filtro por continente, que funciona junto com a busca
- Botão para limpar os filtros
- Mensagens de carregamento, de erro e de "nenhum país encontrado"
- Layout em grade responsivo (computador, tablet e celular)

## Tecnologias

- React (useState, useEffect, componentes e props)
- JavaScript (fetch com async/await, filter, map)
- CSS (Grid e Flexbox)
- Vite

## Como rodar no seu computador

```bash
git clone https://github.com/thiagopmatos/explorador-paises.git
cd explorador-paises
npm install
npm run dev
```

## Créditos

- Dados dos países: [mledoze/countries](https://github.com/mledoze/countries) (licença ODbL)
- Bandeiras: [Flagpedia / flagcdn](https://flagcdn.com)