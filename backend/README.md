# Backend do zero — API de Tarefas

Projeto didático para quem vem de **QA + JavaScript** e quer começar em **backend**.

Você vai subir uma API REST com **Node.js + Express**, testar com **Jest + Supertest** e entender o fluxo request → response.

## O que este projeto faz

CRUD de tarefas:

| Método | Rota | O que faz | Status típico |
|--------|------|-----------|---------------|
| GET | `/health` | Healthcheck | 200 |
| GET | `/tasks` | Lista todas | 200 |
| GET | `/tasks/:id` | Busca uma | 200 / 404 |
| POST | `/tasks` | Cria | 201 / 400 |
| PATCH | `/tasks/:id` | Atualiza | 200 / 400 / 404 |
| DELETE | `/tasks/:id` | Remove | 204 / 404 |

Dados ficam **em memória** (somem ao reiniciar). Isso é proposital: primeiro o HTTP e a estrutura; banco vem depois.

## Estrutura

```text
backend/
├── package.json
├── README.md          ← você está aqui
├── src/
│   ├── server.js      ← sobe a porta
│   ├── app.js         ← Express + middlewares + rotas
│   ├── routes/
│   │   └── tasks.js   ← endpoints de /tasks
│   └── store/
│       └── tasksStore.js  ← "banco" em memória
└── tests/
    └── tasks.test.js  ← testes de API (mentalidade QA)
```

## Como rodar

```bash
cd backend
npm install
npm start
```

API em `http://localhost:3000`.

Modo com reload automático:

```bash
npm run dev
```

## Experimente no terminal

```bash
# health
curl http://localhost:3000/health

# criar
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Estudar backend"}'

# listar
curl http://localhost:3000/tasks

# buscar
curl http://localhost:3000/tasks/1

# atualizar
curl -X PATCH http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"done":true}'

# apagar
curl -X DELETE http://localhost:3000/tasks/1
```

## Testes

```bash
cd backend
npm test
```

É o mesmo raciocínio do Cypress de API: status + body. Aqui o app roda em memória via Supertest (sem abrir browser).

## Mapa mental (QA → backend)

| No Cypress / QA | Aqui no backend |
|-----------------|-----------------|
| `cy.request` / assert status | rota Express + `res.status()` |
| fixture / payload | `req.body` |
| setup/teardown | `beforeEach` + `resetStore()` |
| 404 esperado | `find` não achou → `404` |
| validação de contrato | `if` no início da rota |

## Ordem para estudar o código

1. `src/store/tasksStore.js` — dados e regras simples  
2. `src/routes/tasks.js` — HTTP (status, body, params)  
3. `src/app.js` — como as peças se conectam  
4. `src/server.js` — só sobe a porta  
5. `tests/tasks.test.js` — prova o comportamento  

## Desafios (sua vez)

Faça um por vez e rode `npm test`:

1. **Filtro** — `GET /tasks?done=true` lista só concluídas  
2. **Título único** — não permitir dois `title` iguais (409)  
3. **Campo `updatedAt`** — atualizar em todo PATCH  
4. **Cypress** — no projeto raiz, bater nesta API com `cy.request`  

## Próximo nível (depois deste projeto)

1. TypeScript  
2. PostgreSQL + migrations  
3. Autenticação (JWT)  
4. Separar `controller` / `service`  
5. Docker Compose só com o banco  

---

Dúvida enquanto lê o código? Pergunte apontando o arquivo/trecho — a gente destrincha juntos.
