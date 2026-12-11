import { HuggingFaceTransformersEmbeddings } from "@langchain/community/embeddings/huggingface_transformers";
import { ChatOpenAI, OpenAIEmbeddings } from "@langchain/openai";
import { config } from "../config";

const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";

function chatModel(model: string) {
  return new ChatOpenAI({
    model,
    apiKey: config.LLM.OPENROUTER_API_KEY,
    configuration: { baseURL: OPENROUTER_BASE_URL },
  });
}

export const llm = chatModel(config.LLM.CHAT_MODEL).withFallbacks(
  config.LLM.FALLBACK_CHAT_MODELS.map(chatModel),
);

// OpenRouter has no embedding endpoints, so embeddings run locally by default.
export const embeddings =
  config.LLM.EMBEDDING_PROVIDER === "openai"
    ? new OpenAIEmbeddings({
        model: config.LLM.EMBEDDING_MODEL,
        apiKey: config.LLM.OPENROUTER_API_KEY,
        configuration: { baseURL: OPENROUTER_BASE_URL },
      })
    : new HuggingFaceTransformersEmbeddings({
        model: config.LLM.LOCAL_EMBEDDING_MODEL,
      });
