/**
 * Shared readiness scoring, company eligibility matching, and cohort analytics
 * used across the PlacePath Demo Studio and dedicated feature routes.
 */

export type TargetTrack = "sde" | "data" | "fintech";
export type DepartmentId = "all" | "cse" | "aids" | "ece";

export interface DriveCandidate {
  id: string;
  company: string;
  role: string;
  packageLpa: string;
  minCgpa: number;
  minDsa: number;
  minCore: number;
  track: TargetTrack;
  rounds: string[];
  focusTip: string;
}

export interface ScoredDrive extends DriveCandidate {
  matchPercent: number;
  eligible: boolean;
  meetsCgpa: boolean;
}

export interface StudentProfileInput {
  cgpa: number;
  dsaScore: number;
  coreScore: number;
  projectCount?: number;
  track?: TargetTrack;
}

export interface DepartmentCohortMetric {
  placed: string;
  avgCtc: string;
  activeOffers: string;
  readiness: string;
}

export const DEMO_DRIVES: DriveCandidate[] = [
  {
    id: "cloudscale",
    company: "CloudScale Systems",
    role: "Software Engineer I",
    packageLpa: "18.5 LPA",
    minCgpa: 7.8,
    minDsa: 70,
    minCore: 65,
    track: "sde",
    rounds: [
      "OA: 2 Medium DSA + 10 CS MCQs",
      "Tech 1: Trees & API Design",
      "Tech 2: Distributed Cache Debug",
    ],
    focusTip: "Focus on Sliding Window, Graphs, and REST latency trade-offs.",
  },
  {
    id: "novadata",
    company: "NovaData AI",
    role: "ML & Data Platform Engineer",
    packageLpa: "21.0 LPA",
    minCgpa: 8.0,
    minDsa: 68,
    minCore: 72,
    track: "data",
    rounds: [
      "OA: SQL + Python Data Pipelines",
      "Tech 1: Feature Store & Vector Search",
      "Hiring Manager: Case Study",
    ],
    focusTip:
      "Review SQL window functions, indexing, and model evaluation metrics.",
  },
  {
    id: "finedge",
    company: "FinEdge Labs",
    role: "Backend FinTech Associate",
    packageLpa: "16.0 LPA",
    minCgpa: 7.5,
    minDsa: 65,
    minCore: 70,
    track: "fintech",
    rounds: [
      "OA: 2 DSA + Concurrency MCQs",
      "Tech 1: ACID Transactions & Locks",
      "Tech 2: Ledger System Design",
    ],
    focusTip:
      "Prioritize DBMS isolation levels, idempotency keys, and concurrency.",
  },
  {
    id: "nexora",
    company: "Nexora Cloud",
    role: "Full-Stack Product Engineer",
    packageLpa: "14.2 LPA",
    minCgpa: 7.0,
    minDsa: 58,
    minCore: 55,
    track: "sde",
    rounds: [
      "OA: React State + 1 Array DSA",
      "Tech 1: Live Component Refactor",
      "Culture & Evidence Review",
    ],
    focusTip:
      "Bring 2 deployed projects into your Placement Evidence portfolio.",
  },
  {
    id: "quantpulse",
    company: "QuantPulse Analytics",
    role: "Quantitative Analyst Intern",
    packageLpa: "24.0 LPA",
    minCgpa: 8.4,
    minDsa: 80,
    minCore: 78,
    track: "fintech",
    rounds: [
      "OA: Probability + Dynamic Programming",
      "Tech 1: Stochastic & Graph DP",
      "Partner Round",
    ],
    focusTip: "Drill expected-value puzzles and 2D Dynamic Programming.",
  },
  {
    id: "vectormind",
    company: "VectorMind Labs",
    role: "Applied AI Engineer",
    packageLpa: "19.5 LPA",
    minCgpa: 7.6,
    minDsa: 64,
    minCore: 68,
    track: "data",
    rounds: [
      "OA: Python + RAG Architecture",
      "Tech 1: Eval Harness & Latency",
      "System Deep-Dive",
    ],
    focusTip:
      "Highlight retrieval evaluation, chunking, and streaming APIs.",
  },
];

export const DEPARTMENT_COHORT_STATS: Record<
  DepartmentId,
  DepartmentCohortMetric
> = {
  all: {
    placed: "86%",
    avgCtc: "14.8 LPA",
    activeOffers: "412",
    readiness: "84 / 100",
  },
  cse: {
    placed: "93%",
    avgCtc: "17.4 LPA",
    activeOffers: "198",
    readiness: "89 / 100",
  },
  aids: {
    placed: "90%",
    avgCtc: "16.9 LPA",
    activeOffers: "114",
    readiness: "87 / 100",
  },
  ece: {
    placed: "78%",
    avgCtc: "11.6 LPA",
    activeOffers: "100",
    readiness: "76 / 100",
  },
};

/**
 * Computes a 0-100 Placement Readiness Index from CGPA, DSA, Core CS,
 * and optional verified project count.
 */
export function computeReadinessIndex({
  cgpa,
  dsaScore,
  coreScore,
  projectCount,
}: StudentProfileInput): number {
  const cgpaNorm = Math.min(100, Math.max(0, ((cgpa - 5) / 5) * 100));
  if (typeof projectCount === "number") {
    const projectScore = Math.min(100, Math.max(0, projectCount * 22));
    return Math.round(
      cgpaNorm * 0.25 + dsaScore * 0.35 + coreScore * 0.25 + projectScore * 0.15
    );
  }
  return Math.round(cgpaNorm * 0.28 + dsaScore * 0.4 + coreScore * 0.32);
}

/**
 * Ranks synthetic campus drives by weighted skill & CGPA compatibility.
 */
export function scoreDrivesForStudent({
  cgpa,
  dsaScore,
  coreScore,
  track,
}: StudentProfileInput): ScoredDrive[] {
  return DEMO_DRIVES.map((drive) => {
    const meetsCgpa = cgpa >= drive.minCgpa;
    const dsaGap = Math.max(0, drive.minDsa - dsaScore);
    const coreGap = Math.max(0, drive.minCore - coreScore);
    const trackBonus = track && drive.track === track ? 12 : 0;
    const rawMatch =
      90 -
      dsaGap * 0.9 -
      coreGap * 0.8 -
      (meetsCgpa ? 0 : (drive.minCgpa - cgpa) * 28) +
      trackBonus;
    const matchPercent = Math.min(98, Math.max(24, Math.round(rawMatch)));
    const eligible = meetsCgpa && dsaGap <= 8 && coreGap <= 8;

    return { ...drive, matchPercent, eligible, meetsCgpa };
  }).sort((a, b) => b.matchPercent - a.matchPercent);
}

/**
 * Identifies the highest-leverage preparation gap for a student profile.
 */
export function identifyPrimaryGap(dsaScore: number, coreScore: number): string {
  if (dsaScore < coreScore) {
    return "DSA & Timed Problem Solving";
  }
  if (coreScore < 75) {
    return "System Design & Core CS (OS / DBMS)";
  }
  return "Mock Interview Polish & Evidence";
}
