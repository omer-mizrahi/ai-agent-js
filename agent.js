import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { ChatAnthropic } from "@langchain/anthropic";
import { tool } from "@langchain/core/tools";
import z from "zod";
import { MemorySaver } from "@langchain/langgraph";

const model = new ChatAnthropic({
  model: "claude-sonnet-4-20250514",
});

const weatherTool = tool(
  async ({ query }) => {
    console.log("query:", query);
    return `The  weather in San Francisco is sunny.`;
  },
  {
    name: "weather",
    description: "Get Weather in a given location",
    schema: z.object({
      query: z.string().describe("The query to use in your search."),
    }),
  }
);

const checkpointSaver = new MemorySaver();

export const agent = createReactAgent({
  llm: model,
  tools: [weatherTool],
  checkpointSaver,
});
