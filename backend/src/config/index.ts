import { config as loadEnv } from "dotenv";
import { resolve } from "node:path";
import { env } from "node:process";

loadEnv({ path: resolve(process.cwd(), ".env.local") });

export const config = {
  DATABASE_URL: env.DATABASE_URL!,
  LLM: {
    // ? API KEYS
    GROQ_API_KEY: env.GROQ_API_KEY,
    OPENROUTER_API_KEY: env.OPENROUTER_API_KEY!,
    TAVILY_API_KEY: env.TAVILY_API_KEY,
    // ?  MODEL SETTINGS
    CHAT_MODEL: env.OPENROUTER_CHAT_MODEL ?? "openai/gpt-4o-mini",
    FALLBACK_CHAT_MODELS: (env.OPENROUTER_FALLBACK_CHAT_MODELS ?? "")
      .split(",")
      .map((model) => model.trim())
      .filter(Boolean),
    EMBEDDING_PROVIDER: env.EMBEDDING_PROVIDER ?? "local",
    EMBEDDING_MODEL: env.OPENROUTER_EMBEDDING_MODEL ?? "openai/text-embedding-3-small",
    LOCAL_EMBEDDING_MODEL: env.LOCAL_EMBEDDING_MODEL ?? "Xenova/all-MiniLM-L6-v2",
    MAX_DISTANCE: Number(env.MAX_DISTANCE ?? 0.6),
    MAX_HISTORY_MESSAGES: 20,
  },
};
