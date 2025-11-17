# To-Do List Avançada (CRUD + Login + Frontend Dinâmico)

**Stack exigida pelo enunciado**: Node.js, React, TypeScript, Sass, MongoDB, JWT, Redux, API REST. fileciteturn0file0

Visual e UX inspirados no **designbr.com.br** (paleta dark, cartões, tipografia clean).

## Como rodar
1. Backend
   ```bash
   cd server
   cp .env.example .env
   npm i
   npm run dev
   ```
2. Frontend
   ```bash
   cd client
   cp .env.example .env
   npm i
   npm run dev
   ```

## Funcionalidades
- Autenticação (JWT)
- CRUD de tarefas com categorias
- Filtros por data (de/até) e status (pendente/concluída)
- Tema escuro (persistente via localStorage)
- Redux Toolkit para estado global
- API RESTful com Express + Mongoose

## Endpoints (resumo)
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/tasks?category=&from=&to=&completed=`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Estrutura de Pastas
- `server/` API (TypeScript)
- `client/` Frontend (React + Vite + TS + Redux + Sass)
