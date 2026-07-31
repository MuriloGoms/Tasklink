# Arquitetura

## Front-end

O front-end está sendo desenvolvido com React e Vite.

A interface é dividida em componentes reutilizáveis visando as boas práticas de modularização.

## Fluxo atual de dados

Atualmente, os dados utilizados nos cards estão definidos diretamente nos
componentes ou em arrays provisórios.

A página Home envia as informações para os componentes por meio de props.

## Fluxo futuro de dados

Futuramente, os dados serão obtidos de uma API.

Fluxo esperado:

Banco de dados → Back-end → API → React → Componentes

Os componentes visuais não precisarão conhecer os detalhes do banco de dados.
Eles continuarão recebendo informações por props.