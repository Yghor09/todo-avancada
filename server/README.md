# To-Do Avançada — API

## Requisitos
- Node 20+
- MongoDB 6+

## Setup rápido
```bash
cp .env.example .env
# ajuste MONGODB_URI e JWT_SECRET
npm i
npm run dev
```
Endpoints principais:
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/tasks?category=...&from=YYYY-MM-DD&to=YYYY-MM-DD&completed=true|false`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`
