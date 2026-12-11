# Revline

A car collection app with vehicle specs, owner reviews, AI-generated review summaries, and a chat assistant that answers questions from the car catalog.

## Features

- Browse seven cars with prices, specs, and owner reviews.
- Generate an on-demand AI summary of reviews, cached in the database for 7 days, with the original reviews kept alongside it for verification.
- Ask questions in chat; answers are grounded in a LanceDB vector index of car profiles, with optional web-search fallback.
- Responsive dark UI built with Next.js, Tailwind CSS, and shadcn-style components.

## Tech stack

- **Client:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, TanStack Query, GSAP.
- **Backend:** Express 5, TypeScript, Bun.
- **Data:** PostgreSQL via Prisma 7 (Neon in this setup), LanceDB for vector search.
- **AI:** OpenRouter chat models via LangChain; local HuggingFace Transformers embeddings (`Xenova/all-MiniLM-L6-v2`).

## Project structure

```
backend/   Express API, Prisma schema/migrations/seed, LangChain graph, vector index
client/    Next.js app router UI and components
```

## Prerequisites

- Bun 1.4+ (`curl -fsSL https://bun.sh/install | bash`)
- A PostgreSQL database (a free [Neon](https://neon.tech) project works well)

## Setup

From the repo root:

```bash
# 1. Install dependencies
(cd backend && bun install)
(cd client && bun install)

# 2. Configure the backend
cp backend/.env.example backend/.env.local
# Edit backend/.env.local and set DATABASE_URL and OPENROUTER_API_KEY

# 3. Set up the database
cd backend
bunx --bun prisma migrate deploy --config prisma7.config.ts
bunx --bun prisma generate --config prisma7.config.ts
bun run seed

# 4. Build the vector index (re-run after seeding or changing the embedding model)
bunx tsx scripts/vectorIndex.ts
```

`.env.local` is gitignored. Never commit real API keys.

## Run locally

Start both servers in separate terminals:

```bash
cd backend && bun run dev   # API at http://localhost:5000
cd client  && bun run dev   # App at http://localhost:3000
```

The client points at the API via `client/lib/api-url.ts` (`http://localhost:5000` by default).

## Environment variables

See `backend/.env.example` for the full template.

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | Postgres connection string |
| `OPENROUTER_API_KEY` | Yes | Chat model and optional fallback models |
| `OPENROUTER_CHAT_MODEL` | Recommended | Model ID used for chat and summaries |
| `OPENROUTER_FALLBACK_CHAT_MODELS` | No | Comma-separated fallback model IDs |
| `EMBEDDING_PROVIDER` | No | `local` (default) or `openai` |
| `LOCAL_EMBEDDING_MODEL` | No | Local embedding model, default `Xenova/all-MiniLM-L6-v2` |
| `OPENROUTER_EMBEDDING_MODEL` | Only with `openai` provider | OpenAI-compatible embedding model |
| `MAX_DISTANCE` | No | Vector-search cutoff, default `0.6` |
| `TAVILY_API_KEY` | No | Enables web search when the vector store has no match |
| `GROQ_API_KEY` | No | Available in config for future use |

Embeddings run locally by default and download the model on first use, so no embedding API key is required. OpenRouter currently offers no embedding endpoints.

## Checks

```bash
cd backend && bun run typecheck
cd client  && bun run lint && bun run build
```

## API

| Endpoint | Description |
| --- | --- |
| `GET /cars` | List all cars |
| `GET /cars/:id` | Car details with reviews |
| `GET /cars/:id/summary` | AI review summary (generates and caches if needed) |
| `POST /chat` | SSE chat; body `{ question, sessionId? }` |

## Images

Car photos in `client/public/cars/` are Wikimedia Commons thumbnails used under their respective licenses; check each source file's page for attribution.
