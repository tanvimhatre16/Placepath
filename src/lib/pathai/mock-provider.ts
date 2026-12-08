import type { ChatProvider } from "./types";

const PROMPT_RESPONSES: { match: RegExp; reply: string }[] = [
  {
    match: /eligib|companies|qualify/i,
    reply:
      "[Demo] Based on an illustrative B.Tech CSE profile (CGPA 8.2, 0 active backlogs, React + DSA focus), you match 14 upcoming campus drives including CloudScale Systems, FinEdge Labs, and NovaData AI. Your Readiness Passport highlights Graph DP and System Design as high-leverage prep areas.",
  },
  {
    match: /2-week|two week|preparation plan|roadmap/i,
    reply:
      "[Demo] Sample 2-Week Sprint (Roadmap Generator):\n• Days 1–4: Arrays, Sliding Window & Trees (18 curated PYQs from Interview Memory Bank)\n• Days 5–8: Core CS (OS deadlocks, DBMS indexing, CN TCP/HTTP) + 2 Peer Skill Exchange mock rounds\n• Days 9–12: Low-level & API design patterns tailored to target Company DNA\n• Days 13–14: Timed OA simulation + Placement Evidence portfolio review.",
  },
  {
    match: /pattern|interview/i,
    reply:
      "[Demo] Interview Pattern Evolution shows a 2026 shift toward practical debugging and system-level follow-ups:\n• Round 1: 2 DSA problems (Medium) + 10 CS fundamentals MCQs\n• Round 2: Live code-extension or API design scenario\n• Round 3: Project deep-dive using verified Placement Evidence.",
  },
  {
    match: /skill|analy[sz]e/i,
    reply:
      "[Demo] Skill Gap Snapshot (Illustrative):\n• Strong: TypeScript/React (88%), SQL Queries (82%), Problem Solving (79%)\n• Needs Focus: Dynamic Programming (54%), Concurrency & OS (61%)\n• Recommended Next Step: Pair with a verified peer mentor in Peer Skill Exchange for 2 mock technicals.",
  },
];

const FALLBACK_REPLY =
  "[Demo] I can walk you through PlacePath's 13 connected modules—such as the Interview Memory Bank, Placement Readiness Passport, Company DNA Profile, or Preparation Roadmap Generator. Try one of the suggested prompts or ask about eligibility, interview patterns, or skill gaps.";

export class MockPathAIProvider implements ChatProvider {
  readonly name = "MockPathAIProvider";
  readonly isDemo = true;

  async sendMessage(message: string): Promise<string> {
    // Brief simulated latency for realistic UI feedback
    await new Promise((resolve) => setTimeout(resolve, 350));

    const found = PROMPT_RESPONSES.find((entry) => entry.match.test(message));
    return found ? found.reply : FALLBACK_REPLY;
  }
}
