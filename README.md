# Residência Codes - Exemplos de Monorepo com Backend e Frontend

Projeto de exemplo didático criado para que **iniciantes** entendam como funciona um **monorepo** — um único repositório que abriga múltiplos módulos — e como acontece a **comunicação entre backend e frontend** em uma aplicação web moderna.

---

## O que é um monorepo?

Em vez de criar um repositório separado para o servidor e outro para a interface, todas as partes do projeto ficam juntas em uma única pasta raiz. Isso facilita:

- enxergar o projeto completo de uma só vez;
- compartilhar contratos de dado (como tipos e schemas) entre camadas;
- rodar e versionar tudo junto.

---

## Estrutura de pastas

```
residencia_codes_examples/
├── backend/          # API REST em Node.js + Express
├── database/         # Schema SQL das entidades
└── frontend/
    └── example/      # Interface em React + TypeScript (Vite)
```

---

## Módulos

### `backend/`

Servidor HTTP construído com **Node.js** e **Express**. Expõe uma API REST com os seguintes grupos de rotas:

#### Usuários (`/users`)

| Método | Rota | Descrição | Auth |
|--------|------|-----------|------|
| `POST` | `/users/signup` | Cadastra novo usuário e retorna um token | — |
| `POST` | `/users/login` | Autentica e retorna um token | — |
| `GET` | `/users` | Lista todos os usuários | — |
| `GET` | `/users/:id` | Retorna um usuário pelo id | — |

#### Postagens (`/posts`)

| Método | Rota | Descrição | Auth |
|--------|------|-----------|------|
| `GET` | `/posts` | Lista todas as postagens | — |
| `GET` | `/posts/:id` | Retorna uma postagem pelo id | — |
| `POST` | `/posts` | Cria uma nova postagem | — |
| `PUT` | `/posts/:id` | Atualiza uma postagem | `Bearer token` (somente o dono) |
| `DELETE` | `/posts/:id` | Remove uma postagem | `Bearer token` (somente o dono) |

> Rotas protegidas exigem o header `Authorization: Bearer <token>` obtido no login/signup.

**Repositórios (camada de dados mock)**

- `repositories/userRepository.js` — dados de usuários em memória; funções: `findAll`, `findById`, `login`, `signup`, `findByToken`.
- `repositories/postRepository.js` — dados de postagens em memória; funções: `findAll`, `findById`, `create`, `update`, `remove`.

Como os dados são mantidos em memória (sem banco real), eles são reiniciados a cada restart do servidor. O `database/schame.sql` descreve como seriam as tabelas em um banco relacional de verdade.

**Como rodar**

```bash
cd backend
npm install
node index.js
# servidor disponível em http://localhost:3000
```

---

### `frontend/`

Interface web construída com **React**, **TypeScript** e **Vite**.

- **`LoginPage`** — formulário de e-mail e senha que consome `POST /users/login` e armazena o token retornado.
- **`PostsPage`** — lista de postagens em grid que consome `GET /posts`. Ao clicar em um card, abre um modal para editar o título e o conteúdo, chamando `PUT /posts/:id` com o token no header. Caso o usuário não seja o dono do post, a API retorna `403` e a mensagem de erro é exibida no modal.

O Vite está configurado com um **proxy** que redireciona chamadas `/api/*` para `http://localhost:3000`, evitando problemas de CORS durante o desenvolvimento.

**Como rodar**

```bash
cd frontend
npm install
npm run dev
# interface disponível em http://localhost:5173
```

---

### `database/`

Contém o arquivo `schame.sql` com o schema relacional das entidades do projeto. Ele serve como referência de como os dados seriam persistidos em um banco como **PostgreSQL** ou **MySQL** em um ambiente de produção.

---

## Fluxo de comunicação

```
[Usuário] → [React (porta 5173)]
                  │
                  │ fetch /api/* (proxy Vite)
                  ↓
           [Express (porta 3000)]
                  │
                  │ lê/escreve
                  ↓
           [Repositórios em memória]
           (simulam um banco de dados)
```

1. O usuário abre o frontend e faz login.
2. O frontend chama a API com `fetch`, passando o token quando necessário.
3. O backend valida a requisição, acessa o repositório e devolve JSON.
4. O frontend exibe os dados na tela.

---

## Credenciais de teste

| Nome | E-mail | Senha | Token |
|------|--------|-------|-------|
| Alice Silva | alice@email.com | 123456 | `token-alice-abc123` |
| Bruno Souza | bruno@email.com | senha123 | `token-bruno-def456` |
| Carla Mendes | carla@email.com | carla321 | `token-carla-ghi789` |
