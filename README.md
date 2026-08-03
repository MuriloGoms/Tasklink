# Tasklink

O Tasklink é uma aplicação web criada com o intuito de criar um ciclo social onde as pessoas podem ajudar ou serem ajudadas através das atividades/missões ganhando recompensas por isso. Mas também foi desenvolvido com o objetivo de prática acadêmica, ajudando em pontos importantes sobre o desenvolvimento.

O objetivo do projeto é permitir que usuários possa se livrar de ações repetitivas do dia dia, podendo terceirizar essas atividades para pessoas que estejam com tempo livre e afim de ganhar um cápital fácil.

## Objetivo do projeto

O projeto está sendo desenvolvido com o objetivo de colocar em prática conhecimentos de desenvolvimento front-end, back-end, manipulação de dados, boas práticas e clean code. Além disso há a possibilidade de futuramente aumentar o escopo do projeto, podendo até se tornar uma negócio rentável.

Durante o desenvolvimento, serão trabalhados conceitos como:

* Criação de interfaces responsivas;
* Componentização com React;
* Estilização com Tailwind CSS;
* Gerenciamento de dados;
* Integração com APIs;
* Autenticação de usuários;
* Persistência de informações em banco de dados;
* Boas práticas;
* Vercionamento de código

## Funcionalidades planejadas

* Cadastro e autenticação de usuários (JWT);
* Criação e gerenciamento de tarefas;
* Visualização de tarefas pendentes;
* Acompanhamento de desempenho;
* Sistema de pontos ou saldo;
* Exibição de informações do perfil;
* Barra de progresso do usuário;
* Dashboard com indicadores;
* Histórico de atividades;
* Integração com banco de dados.

## Tecnologias utilizadas

* React;
* JavaScript;
* Tailwind CSS;
* Vite;
* Lucid Icons;
* Node.js
* PostgresSQL
* Biblioteca de gráficos;
* Git e GitHub.

Outras tecnologias poderão ser adicionadas durante o desenvolvimento.

## Estado atual

Atualmente, o projeto está na fase de desenvolvimento inicial, contando apenas com a parte visual da home.

Já foram desenvolvidos ou iniciados:

* Sidebar de navegação;
* Header da aplicação;
* Card de saldo;
* Área de perfil;
* Cards de indicadores;
* Card de desempenho;
* Gráfico de desempenho;
* Barra de progresso;
* Card de tarefas pendentes;
* Card de tarefas concluídas;
* Layout da página de login.

Neste momento, os dados apresentados na interface são provisórios. Futuramente, essas informações serão obtidas por meio de uma API e de um banco de dados.

## Como executar o projeto

Clone o repositório:

```bash
git clone URL_DO_REPOSITORIO
```

Acesse a pasta do projeto:

```bash
cd tasklink
```

Instale as dependências:

```bash
npm install
```

Execute o ambiente de desenvolvimento:

```bash
npm run dev
```

Depois, abra no navegador o endereço exibido pelo Vite.

## Organização do projeto

```text
src/
├── assets/
├── components/
├── pages/
├── services/
├── App.jsx
└── main.jsx
```

A pasta `components` contém os elementos reutilizáveis da interface, como cards, sidebar, header e itens de atividade.

A pasta `pages` contém as páginas completas da aplicação, como a página inicial e o dashboard.

A pasta `services` será utilizada futuramente para organizar a comunicação com APIs.

Veja a documentação completa em `docs/`

## Próximos passos

* Melhorar a responsividade;
* Criar novas páginas;
* Implementar o formulário de criação de tarefas;
* Adicionar navegação entre páginas;
* Criar o back-end;
* Integrar o projeto com um banco de dados;
* Substituir os dados provisórios por dados reais;
* Implementar autenticação;
* Realizar testes.

## Autor

Projeto desenvolvido por [Murilo Gomes].

## Status

Em desenvolvimento.
