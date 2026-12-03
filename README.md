# Injibara Smart City Management Information System

The repository contains a React/Vite client and an Express/PostgreSQL API:

```text
injibara-smart-city/
├── client/   React + Vite application
└── server/   Express API, migrations, and tests
```

## Start the client

From this repository root:

```bash
npm run dev
```

Or from the client folder:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173. The Vite development server proxies `/api` requests to the API at `http://localhost:5000`.

## Start the API

Configure the private `server/.env` using `server/.env.example`, then run:

```bash
npm run db:migrate
npm run db:seed
npm run server:start
```

Never commit or share `server/.env`. PostgreSQL credentials must match the local PostgreSQL instance.
