import { TavilySearch } from "@langchain/tavily";
import { config } from "../config";

// Web search is optional: the vector store is the primary source of context.
export const webSearch = config.LLM.TAVILY_API_KEY
  ? new TavilySearch({
      maxResults: 3,
      tavilyApiKey: config.LLM.TAVILY_API_KEY,
    })
  : {
      invoke: async () => [],
    };
