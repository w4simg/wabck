![wabck banner](./assets/banner.jpg)

# create-wabck

> **Scaffold production-ready Express.js backends in seconds.**

## 🚀 Usage

```bash
npm create wabck@latest my-api
```

or run directly with `npx`:

```bash
npx create-wabck my-api
```

Or install globally:

```bash
npm install -g create-wabck
wabck my-api
```

---

## ✨ Features

| Feature | Details |
|---------|---------|
| 🌐 Language | JavaScript (ESM) or TypeScript (strict mode) |
| 🗄 Database | MongoDB (Mongoose), PostgreSQL (Prisma), MySQL (`mysql2`), SQLite (`better-sqlite3`), or None |
| 🔐 Auth | JWT (`jsonwebtoken` + `bcryptjs`), Clerk (`@clerk/express`), Firebase (`firebase-admin`), or None |
| ✅ Validation | Zod, Joi, Express Validator, or None |
| 🔗 API Style | REST or GraphQL (Apollo Server 4) |
| 📖 Docs | Swagger UI + `openapi.yaml` (OpenAPI 3.0) |
| 🐳 Docker | Multi-stage `Dockerfile` + `docker-compose.yml` + `.dockerignore` |
| ⚡ Package managers | `npm`, `pnpm`, `yarn`, `bun` |

## 🎨 CLI Experience

- **ASCII art banner** with gradient colors (`figlet` + `gradient-string`)
- **Animated spinners** for every step (`ora`)
- **Color-coded prompts** (`@inquirer/prompts` + `chalk`)
- **Automatic rollback** if scaffolding fails mid-way
- **Boxed success summary** (`boxen`) with numbered next steps

## 🏗 Generated Structure

```
my-api/
├── src/
│   ├── config/          db.js + env.js
│   ├── controllers/     user.controller.js
│   ├── middlewares/     error, notFound, rateLimiter, auth
│   ├── models/          user.model.js
│   ├── routes/          index, health, user [+ auth]
│   ├── services/        user.service.js
│   ├── swagger/         index.js (optional, Swagger UI)
│   ├── utils/           asyncHandler, ApiError, ApiResponse
│   ├── validators/      user.validator.js (optional)
│   ├── constants/       HTTP_STATUS, ROLES, PAGINATION
│   ├── helpers/         token.helper.js (JWT)
│   ├── types/           (TypeScript only)
│   ├── graphql/         (GraphQL only)
│   ├── app.js
│   └── server.js
├── prisma/              schema.prisma (PostgreSQL only)
├── openapi.yaml         (optional, OpenAPI 3.0 YAML spec)
├── .env
├── .env.example
├── .prettierrc
├── eslint.config.js
├── Dockerfile           (optional)
├── docker-compose.yml   (optional)
└── .dockerignore        (optional)
```

## 🔗 Generated Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/health` | Health + uptime |
| GET | `/api/v1/users` | List users |
| POST | `/api/v1/users` | Create user |
| GET | `/api/v1/users/:id` | Get user |
| PUT | `/api/v1/users/:id` | Update user |
| DELETE | `/api/v1/users/:id` | Delete user |
| POST | `/api/v1/auth/register` | Register (JWT) |
| POST | `/api/v1/auth/login` | Login (JWT) |
| GET | `/api/v1/auth/me` | Profile (JWT) |
| GET | `/api-docs` | Swagger UI (Interactive Docs) |
| GET | `/api-docs.yaml` | OpenAPI 3.0 YAML Spec |
| GET | `/api-docs.json` | OpenAPI 3.0 JSON Spec |

## 📜 License

MIT
