import { MockPathAIProvider } from "./mock-provider";
import type { ChatProvider } from "./types";

export type { ChatContext, ChatMessage, ChatProvider, ChatRole } from "./types";
export { MockPathAIProvider } from "./mock-provider";

/**
 * Factory returning the active PathAI chat provider.
 *
 * To integrate a real LLM:
 * 1. Create a Next.js Route Handler at `src/app/api/pathai/route.ts` that reads
 *    your server-only secret (e.g. `process.env.OPENAI_API_KEY` or `GEMINI_API_KEY`).
 * 2. Implement a `ServerRouteProvider` conforming to `ChatProvider` that POSTs to `/api/pathai`.
 * 3. Swap the return value below when `NEXT_PUBLIC_PATHAI_LIVE === "true"`.
 */
export function getPathAIProvider(): ChatProvider {
  return new MockPathAIProvider();
}
