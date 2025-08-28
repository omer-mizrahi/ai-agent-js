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
    return `The  weather in New York is sunny.`;
  },
  {
    name: "weather",
    description: "Get Weather in a specific city",
    schema: z.object({
      query: z.string().describe("The query to use in your search."),
    }),
  }
);

const checkpointSaver = new MemorySaver();

const agent = createReactAgent({
  llm: model,
  tools: [weatherTool],
  checkpointSaver,
});

const result = await agent.invoke(
  {
    messages: [
      {
        role: "user",
        content: "What's the weather like in New York?",
      },
    ],
  },
  {
    configurable: { thread_id: 12 },
  }
);

const followUp = await agent.invoke(
  {
    messages: [{ role: "user", content: "What city is that for?" }],
  },
  { configurable: { thread_id: 12 } }
);

console.log(result.messages.at(-1)?.content);
console.log("followUp:", followUp.messages.at(-1)?.content);
