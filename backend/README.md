# ai-ml

Backend for the Revline app: Express API, Prisma/Postgres, and a LanceDB vector index for car chat.

## Setup

1. `bun install`
2. Copy `.env.example` to `.env.local` and fill in the values (`.env.local` is gitignored).
3. `bunx --bun prisma migrate deploy --config prisma7.config.ts`
4. `bunx --bun prisma generate --config prisma7.config.ts`
5. `bun run seed`
6. `bunx tsx scripts/vectorIndex.ts` (re-run after seeding or changing the embedding model)

## Run

`bun run dev` — API at http://localhost:5000

## Configuration notes

- Chat uses OpenRouter with `OPENROUTER_CHAT_MODEL` and `OPENROUTER_FALLBACK_CHAT_MODELS`.
- Embeddings run locally via `@huggingface/transformers` (`Xenova/all-MiniLM-L6-v2`) by default, so no embedding API key is needed. To use an OpenAI-compatible endpoint instead, set `EMBEDDING_PROVIDER=openai`.
- Set `TAVILY_API_KEY` to enable web search fallback when the vector store has no match.
- Set `MAX_DISTANCE` to tune the vector-search cutoff (default `0.6`).
