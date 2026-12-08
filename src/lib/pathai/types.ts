export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: string;
  isDemo?: boolean;
}

export interface ChatContext {
  activeSection?: string;
}

/**
 * Interface for PathAI chat providers.
 * Currently backed by MockProvider for frontend demonstration.
 * To connect a real LLM, implement a provider that calls a server-side
 * Next.js Route Handler (e.g. POST /api/pathai) — never expose API keys in client code.
 */
export interface ChatProvider {
  readonly name: string;
  readonly isDemo: boolean;
  sendMessage(
    message: string,
    history: ChatMessage[],
    context?: ChatContext
  ): Promise<string>;
}
