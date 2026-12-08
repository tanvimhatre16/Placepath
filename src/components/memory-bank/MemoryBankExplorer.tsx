"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Bookmark,
  BookOpen,
  Building2,
  Plus,
  Search,
  Sparkles,
  ThumbsUp,
  X,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { PlacePathLogo } from "@/components/ui/PlacePathLogo";

export interface MemoryBankEntry {
  id: string;
  company: string;
  role: string;
  ctc: string;
  batch: string;
  difficulty: "Easy" | "Medium" | "Hard";
  outcome: "Offer Accepted" | "Cleared Technical" | "Final Round";
  topics: string[];
  rounds: {
    title: string;
    questions: string[];
  }[];
  takeaway: string;
  contributor: string;
}

const INITIAL_MEMORY_LOGS: MemoryBankEntry[] = [
  {
    id: "mb-cloudscale-1",
    company: "CloudScale Systems",
    role: "Software Engineer I",
    ctc: "18.5 LPA",
    batch: "2026 Batch",
    difficulty: "Medium",
    outcome: "Offer Accepted",
    topics: ["DSA", "Trees", "System Design", "REST APIs"],
    rounds: [
      {
        title: "Online Assessment (90 mins)",
        questions: [
          "Minimum time to rot all oranges in a weighted grid (BFS variation).",
          "Subarray sum divisible by K with negative integers.",
          "10 CS fundamentals MCQs on OS paging, TCP handshake, and B+ Trees.",
        ],
      },
      {
        title: "Technical Round 1 (55 mins)",
        questions: [
          "Lowest Common Ancestor in a binary tree with parent pointers & O(1) space.",
          "Design a rate-limited notification dispatcher supporting per-user burst quotas.",
        ],
      },
      {
        title: "Technical Round 2 (45 mins)",
        questions: [
          "Debug a memory leak in an LRU Cache implementation and explain cache eviction under contention.",
          "Deep dive on your Placement Evidence project architecture & database indexing.",
        ],
      },
    ],
    takeaway:
      "Explain time/space trade-offs out loud before coding; they value clean edge-case handling.",
    contributor: "Rohan K. · CSE (Verified)",
  },
  {
    id: "mb-novadata-1",
    company: "NovaData AI",
    role: "ML & Data Platform Engineer",
    ctc: "21.0 LPA",
    batch: "2026 Batch",
    difficulty: "Hard",
    outcome: "Offer Accepted",
    topics: ["SQL", "Python", "Data Pipelines", "RAG"],
    rounds: [
      {
        title: "Online Assessment (75 mins)",
        questions: [
          "Write a PostgreSQL window-function query for rolling 7-day user retention.",
          "Optimize a Python ETL script processing 1M JSONL events under 512MB RAM.",
        ],
      },
      {
        title: "Technical Round 1 (60 mins)",
        questions: [
          "Design an incremental feature store with point-in-time correctness.",
          "Diagnose high P99 retrieval latency in a hybrid BM25 + vector search pipeline.",
        ],
      },
      {
        title: "Hiring Manager Round (40 mins)",
        questions: [
          "How do you evaluate chunking quality and prevent silent hallucination regressions?",
        ],
      },
    ],
    takeaway:
      "Brush up on SQL window functions (LAG, DENSE_RANK) and streaming backpressure.",
    contributor: "Ananya M. · AI-DS (Verified)",
  },
  {
    id: "mb-finedge-1",
    company: "FinEdge Labs",
    role: "Backend FinTech Associate",
    ctc: "16.0 LPA",
    batch: "2026 Batch",
    difficulty: "Medium",
    outcome: "Offer Accepted",
    topics: ["DBMS", "Concurrency", "DSA", "Java/Go"],
    rounds: [
      {
        title: "Online Assessment (60 mins)",
        questions: [
          "Merge K sorted transaction streams & detect cycle in a directed graph.",
          "12 MCQs on ACID isolation levels, deadlocks, and HTTP idempotency.",
        ],
      },
      {
        title: "Technical Round 1 (50 mins)",
        questions: [
          "Prevent double-spending under concurrent retries using SELECT FOR UPDATE and idempotency keys.",
          "Implement a thread-safe token bucket limiter.",
        ],
      },
    ],
    takeaway:
      "Know Serializable vs Repeatable Read anomalies and real-world deadlock prevention.",
    contributor: "Siddharth V. · IT (Verified)",
  },
  {
    id: "mb-quantpulse-1",
    company: "QuantPulse Analytics",
    role: "Quantitative Analyst Intern",
    ctc: "24.0 LPA",
    batch: "2026 Batch",
    difficulty: "Hard",
    outcome: "Cleared Technical",
    topics: ["Dynamic Programming", "Probability", "Graphs"],
    rounds: [
      {
        title: "Online Assessment (90 mins)",
        questions: [
          "Expected number of tosses for consecutive HHT pattern.",
          "2D Grid DP with state compression & bitmasking.",
        ],
      },
      {
        title: "Technical Round 1 (60 mins)",
        questions: [
          "Shortest path in a graph with at most K discounted edges (Dijkstra + state).",
          "Live brainteaser on conditional expectation and Bayes updates.",
        ],
      },
    ],
    takeaway:
      "Practice Markov chain state equations and multi-state Dijkstra problems.",
    contributor: "Meera N. · CSE (Verified)",
  },
  {
    id: "mb-nexora-1",
    company: "Nexora Cloud",
    role: "Full-Stack Product Engineer",
    ctc: "14.2 LPA",
    batch: "2025 Batch",
    difficulty: "Easy",
    outcome: "Offer Accepted",
    topics: ["React", "TypeScript", "REST APIs", "DSA"],
    rounds: [
      {
        title: "Online Assessment (60 mins)",
        questions: [
          "Build a debounced search input with race-condition cancellation.",
          "Two-pointer array partitioning problem.",
        ],
      },
      {
        title: "Technical Round 1 (45 mins)",
        questions: [
          "Refactor a slow React list with virtualization and memoized selectors.",
          "Walk through your deployed portfolio projects and Lighthouse optimizations.",
        ],
      },
    ],
    takeaway:
      "Having 2 live deployed projects with clean READMEs made the interview conversational.",
    contributor: "Kabir S. · CSE (Verified)",
  },
  {
    id: "mb-tcs-digital",
    company: "TCS Digital",
    role: "Systems Engineer (Digital)",
    ctc: "7.5 LPA",
    batch: "2026 Batch",
    difficulty: "Easy",
    outcome: "Offer Accepted",
    topics: ["DSA", "SQL", "OOPs", "Aptitude"],
    rounds: [
      {
        title: "NQT + Coding Assessment",
        questions: [
          "Rotate matrix 90 degrees in-place and count frequency of substrings.",
          "Quantitative aptitude & verbal reasoning.",
        ],
      },
      {
        title: "Technical + HR Panel (35 mins)",
        questions: [
          "Explain polymorphism, normalization (1NF–BCNF), and SQL JOIN differences.",
          "Discuss your final-year capstone project and team conflict resolution.",
        ],
      },
    ],
    takeaway:
      "Strong OOPs + SQL fundamentals and clear project storytelling seal the Digital offer.",
    contributor: "Priya D. · ECE (Verified)",
  },
];

const DIFFICULTY_STYLES: Record<MemoryBankEntry["difficulty"], string> = {
  Easy: "border-[#24D8FF]/40 bg-[#24D8FF]/10 text-[#24D8FF]",
  Medium: "border-[#258BFF]/40 bg-[#258BFF]/15 text-[#60A5FA]",
  Hard: "border-[#A855F7]/45 bg-[#8855FF]/15 text-[#C084FC]",
};

const CUSTOM_STORAGE_KEY = "placepath_memory_bank_custom_v1";
const SAVED_STORAGE_KEY = "placepath_memory_bank_saved_v1";

export function MemoryBankExplorer() {
  const [entries, setEntries] = useState<MemoryBankEntry[]>(INITIAL_MEMORY_LOGS);
  const [savedIds, setSavedIds] = useState<Set<string>>(() => new Set());
  const [upvotedIds, setUpvotedIds] = useState<Set<string>>(() => new Set());
  const [savedOnly, setSavedOnly] = useState(false);
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<"All" | "Easy" | "Medium" | "Hard">("All");
  const [showUpload, setShowUpload] = useState(false);

  // Hydrate persisted custom logs & saved bookmarks from localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const rawCustom = localStorage.getItem(CUSTOM_STORAGE_KEY);
        if (rawCustom) {
          const parsed = JSON.parse(rawCustom) as MemoryBankEntry[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setEntries([...parsed, ...INITIAL_MEMORY_LOGS]);
          }
        }
        const rawSaved = localStorage.getItem(SAVED_STORAGE_KEY);
        if (rawSaved) {
          const parsedSaved = JSON.parse(rawSaved) as string[];
          if (Array.isArray(parsedSaved)) setSavedIds(new Set(parsedSaved));
        }
      } catch {
        // Ignore storage errors in restricted environments
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      try {
        localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(Array.from(next)));
      } catch {}
      return next;
    });
  };

  const toggleUpvote = (id: string) => {
    setUpvotedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // Pre-index normalized search strings once per entries update (O(1) per-keystroke allocation)
  const searchIndex = useMemo(() => {
    const index = new Map<string, string>();
    for (const entry of entries) {
      const parts = [
        entry.company,
        entry.role,
        ...entry.topics,
        ...entry.rounds.flatMap((r) => r.questions),
      ];
      index.set(entry.id, parts.join("\n").toLowerCase());
    }
    return index;
  }, [entries]);

  // Upload form state
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [ctc, setCtc] = useState("");
  const [newDiff, setNewDiff] = useState<"Easy" | "Medium" | "Hard">("Medium");
  const [topicsText, setTopicsText] = useState("DSA, System Design");
  const [questionText, setQuestionText] = useState("");
  const [takeaway, setTakeaway] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((entry) => {
      if (savedOnly && !savedIds.has(entry.id)) return false;
      if (difficulty !== "All" && entry.difficulty !== difficulty) return false;
      if (!q) return true;
      return (searchIndex.get(entry.id) ?? "").includes(q);
    });
  }, [entries, query, difficulty, savedOnly, savedIds, searchIndex]);

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !questionText.trim()) return;

    const newEntry: MemoryBankEntry = {
      id: `mb-custom-${Date.now()}`,
      company: company.trim(),
      role: role.trim() || "Software Engineer",
      ctc: ctc.trim() || "12.0 LPA",
      batch: "2026 Batch",
      difficulty: newDiff,
      outcome: "Cleared Technical",
      topics: topicsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      rounds: [
        {
          title: "Submitted Interview Round",
          questions: questionText
            .split("\n")
            .map((q) => q.trim())
            .filter(Boolean),
        },
      ],
      takeaway:
        takeaway.trim() ||
        "Saved locally in your browser session.",
      contributor: "You · Local Session",
    };

    setEntries((prev) => {
      const updated = [newEntry, ...prev];
      const customOnly = updated.filter((item) =>
        item.id.startsWith("mb-custom-")
      );
      try {
        localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(customOnly));
      } catch {}
      return updated;
    });
    setCompany("");
    setRole("");
    setCtc("");
    setQuestionText("");
    setTakeaway("");
    setShowUpload(false);
  };

  return (
    <div className="cosmic-grid-bg min-h-screen text-[#0F172A]">
      <header className="sticky top-0 z-40 border-b border-white/15 bg-[#5A89D4]/85 text-white backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to PlacePath</span>
            </Link>
            <PlacePathLogo className="hidden sm:inline-flex" />
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/demo"
              className="hidden rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 sm:inline-flex"
            >
              Run Demo Model
            </Link>
            <Button size="sm" onClick={() => setShowUpload((v) => !v)}>
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Upload Demo Log</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1E3A8A]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Interview Memory Bank · Demo Archive</span>
            </div>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Verified Campus Interview Experiences
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#1E293B] sm:text-base">
              Search round-by-round questions, difficulty tags, and senior
              takeaways across {entries.length} illustrative campus drives—or
              upload a new demo log below.
            </p>
          </div>

          {/* Search & Difficulty Filter */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#24D8FF]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search company, DSA, SQL..."
                aria-label="Search interview memory bank"
                className="w-full rounded-xl border border-white/15 bg-[#0A1230]/85 py-2 pr-3 pl-9 text-xs text-white placeholder:text-[#AAB6D3]/60 focus:border-[#24D8FF] focus:outline-none sm:w-64"
              />
            </div>

            <div className="inline-flex rounded-xl border border-white/15 bg-[#0A1230]/80 p-1">
              {(["All", "Easy", "Medium", "Hard"] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setDifficulty(lvl)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    difficulty === lvl
                      ? "bg-[#258BFF] text-white"
                      : "text-[#AAB6D3] hover:text-white"
                  }`}
                >
                  {lvl}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setSavedOnly((v) => !v)}
                className={`ml-1 inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  savedOnly
                    ? "bg-[#8855FF] text-white"
                    : "text-[#AAB6D3] hover:text-white"
                }`}
              >
                <Bookmark className="h-3 w-3" aria-hidden="true" />
                Saved ({savedIds.size})
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Upload Demo Experience Form */}
        {showUpload && (
          <GlassCard
            tilt={false}
            accent="cyan"
            className="mt-6 border-[#24D8FF]/40 p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white">
                Upload Demo Interview Experience
              </h2>
              <button
                type="button"
                onClick={() => setShowUpload(false)}
                aria-label="Close upload form"
                className="rounded-lg p-1 text-[#AAB6D3] hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form
              onSubmit={handleUpload}
              className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company (e.g. Stripe Campus)"
                className="rounded-xl border border-white/15 bg-[#05091F]/80 px-3 py-2 text-xs text-white placeholder:text-[#AAB6D3]/60 focus:border-[#24D8FF] focus:outline-none"
              />
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Role (e.g. Backend Intern)"
                className="rounded-xl border border-white/15 bg-[#05091F]/80 px-3 py-2 text-xs text-white placeholder:text-[#AAB6D3]/60 focus:border-[#24D8FF] focus:outline-none"
              />
              <input
                type="text"
                value={ctc}
                onChange={(e) => setCtc(e.target.value)}
                placeholder="CTC (e.g. 18 LPA)"
                className="rounded-xl border border-white/15 bg-[#05091F]/80 px-3 py-2 text-xs text-white placeholder:text-[#AAB6D3]/60 focus:border-[#24D8FF] focus:outline-none"
              />
              <select
                value={newDiff}
                onChange={(e) =>
                  setNewDiff(e.target.value as "Easy" | "Medium" | "Hard")
                }
                aria-label="Difficulty"
                className="rounded-xl border border-white/15 bg-[#05091F]/80 px-3 py-2 text-xs text-white focus:border-[#24D8FF] focus:outline-none"
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>

              <input
                type="text"
                value={topicsText}
                onChange={(e) => setTopicsText(e.target.value)}
                placeholder="Topics (comma-separated)"
                className="rounded-xl border border-white/15 bg-[#05091F]/80 px-3 py-2 text-xs text-white placeholder:text-[#AAB6D3]/60 focus:border-[#24D8FF] focus:outline-none sm:col-span-2"
              />
              <input
                type="text"
                value={takeaway}
                onChange={(e) => setTakeaway(e.target.value)}
                placeholder="Key senior takeaway"
                className="rounded-xl border border-white/15 bg-[#05091F]/80 px-3 py-2 text-xs text-white placeholder:text-[#AAB6D3]/60 focus:border-[#24D8FF] focus:outline-none sm:col-span-2"
              />

              <textarea
                required
                rows={2}
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                placeholder="Questions asked (one per line)"
                className="rounded-xl border border-white/15 bg-[#05091F]/80 px-3 py-2 text-xs text-white placeholder:text-[#AAB6D3]/60 focus:border-[#24D8FF] focus:outline-none sm:col-span-2 lg:col-span-3"
              />

              <Button type="submit" className="h-full">
                Add to Memory Bank
              </Button>
            </form>
          </GlassCard>
        )}

        {/* Memory Bank Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filtered.map((entry) => (
            <GlassCard key={entry.id} accent="blue" tilt={false} className="p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-[#24D8FF]" aria-hidden="true" />
                    <h2 className="text-lg font-bold text-white">
                      {entry.company}
                    </h2>
                    <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-white">
                      {entry.ctc}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        DIFFICULTY_STYLES[entry.difficulty]
                      }`}
                    >
                      {entry.difficulty}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleUpvote(entry.id)}
                      aria-label={`Mark ${entry.company} helpful`}
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                        upvotedIds.has(entry.id)
                          ? "border-[#24D8FF] bg-[#24D8FF]/15 text-[#24D8FF]"
                          : "border-white/15 bg-white/5 text-[#AAB6D3] hover:text-white"
                      }`}
                    >
                      <ThumbsUp className="h-3 w-3" aria-hidden="true" />
                      <span>{upvotedIds.has(entry.id) ? 13 : 12}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSave(entry.id)}
                      aria-label={`Bookmark ${entry.company}`}
                      className={`rounded-full border p-1 transition-colors cursor-pointer ${
                        savedIds.has(entry.id)
                          ? "border-[#A855F7] bg-[#8855FF]/20 text-[#C084FC]"
                          : "border-white/15 bg-white/5 text-[#AAB6D3] hover:text-white"
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <p className="mt-1 text-xs text-[#AAB6D3]">
                  {entry.role} · {entry.batch} ·{" "}
                  <span className="text-[#24D8FF]">{entry.outcome}</span>
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {entry.topics.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/10 bg-[#05091F]/80 px-2 py-0.5 text-[11px] text-[#AAB6D3]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-4 space-y-3">
                  {entry.rounds.map((r) => (
                    <div
                      key={r.title}
                      className="rounded-xl border border-white/10 bg-[#05091F]/70 p-3.5"
                    >
                      <p className="text-xs font-bold text-[#24D8FF]">
                        {r.title}
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {r.questions.map((q) => (
                          <li
                            key={q}
                            className="text-xs leading-relaxed text-white/90"
                          >
                            • {q}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-col justify-between gap-2 border-t border-white/10 pt-3 sm:flex-row sm:items-center">
                <p className="flex items-start gap-1.5 text-xs text-[#AAB6D3]">
                  <Sparkles
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A855F7]"
                    aria-hidden="true"
                  />
                  <span>{entry.takeaway}</span>
                </p>
                <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-[#24D8FF]">
                  <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  {entry.contributor}
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      </main>
    </div>
  );
}
