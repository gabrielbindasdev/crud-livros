# 📚 CRUD de Livros — Full Stack

Aplicação Full Stack para gerenciamento de livros, desenvolvida com **Java, Spring Boot e React**. O projeto permite cadastrar, consultar, atualizar, excluir e pesquisar livros, integrando uma API REST a uma interface web interativa.

O objetivo é aplicar conceitos utilizados no desenvolvimento de sistemas reais, trabalhando tanto no Backend quanto no Frontend.

## 🚀 Tecnologias utilizadas

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- Hibernate
- Maven
- API REST
- Axios (integração com o frontend)

### Frontend
- React
- JavaScript
- Vite
- React Router
- Axios
- TanStack Query
- Hooks do React (`useState`, `useEffect`, `useReducer`, entre outros)

## ⚙️ Funcionalidades

- Cadastro de livros.
- Consulta de livros cadastrados.
- Busca de livros por ID.
- Pesquisa por título.
- Pesquisa por autor.
- Pesquisa por ano de publicação.
- Atualização de informações dos livros.
- Exclusão de livros.
- Paginação dos resultados.
- Navegação entre páginas utilizando React Router.
- Gerenciamento de requisições e cache com TanStack Query.

## 🏗️ Arquitetura do projeto

O projeto está dividido em duas aplicações independentes, comunicando-se através de uma API REST.

```text
crud-livros/
│
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── mvnw
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

**Backend:** responsável pelas regras de negócio, processamento das requisições HTTP, persistência e gerenciamento dos dados.

**Frontend:** responsável pela interface, interação com o usuário, navegação e comunicação com o Backend.

## 💼 Aplicações na vida real

Um sistema de gerenciamento de livros pode ser utilizado em diferentes cenários:

- **Bibliotecas:** controlar o catálogo de livros, consultar obras e manter informações atualizadas.
- **Livrarias:** organizar o acervo e facilitar a localização de livros por título, autor ou ano.
- **Instituições de ensino:** gerenciar materiais bibliográficos disponíveis para alunos e professores.
- **Acervos pessoais:** organizar coleções particulares e manter um registro das obras.

Em um ambiente empresarial, esse tipo de aplicação reduz a necessidade de controles manuais em planilhas, centraliza informações e facilita a consulta e manutenção dos registros.

## 🧠 Conceitos aplicados

Durante o desenvolvimento, foram trabalhados conceitos importantes do desenvolvimento Full Stack:

**Backend**
- Desenvolvimento de APIs REST.
- Separação de responsabilidades.
- Integração com banco de dados.
- Operações CRUD.
- Persistência de dados com JPA.

**Frontend**
- Componentização com React.
- Comunicação com APIs utilizando Axios.
- Gerenciamento de estados com Hooks.
- Gerenciamento de requisições com TanStack Query.
- Cache de dados e atualização de consultas.
- Navegação entre páginas com React Router.
- Organização de componentes e páginas.

## ▶️ Como executar o projeto

### 1. Backend

Entre na pasta:

```bash
cd backend
```

Execute a aplicação:

```bash
./mvnw spring-boot:run
```

No Windows, também é possível utilizar:

```powershell
.\mvnw.cmd spring-boot:run
```

Configure previamente o banco de dados e as credenciais no arquivo `application.properties`, conforme sua configuração local.

### 2. Frontend

Entre na pasta:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor:

```bash
npm run dev
```

O Vite disponibilizará o endereço local da aplicação no terminal.

## 🔮 Melhorias futuras

- Implementar autenticação e autorização de usuários.
- Criar controle de empréstimos e devoluções.
- Adicionar testes automatizados no Backend e Frontend.
- Implementar filtros avançados para pesquisa de livros.

## 👨‍💻 Desenvolvedor

**Gabriel Da Silva Bindas**

Projeto desenvolvido com o objetivo de aprofundar conhecimentos em Java, Spring Boot, React e desenvolvimento Full Stack, aplicando conceitos utilizados na construção de aplicações web.
