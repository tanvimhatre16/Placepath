import type {
  DashboardPreviewData,
  EcosystemPillar,
  FeatureCardItem,
  FloatingCampusCard,
  NavMenuGroup,
  PlacePathModule,
  ProcessStep,
  SampleAlert,
} from "@/types/placepath";

export const SITE_META = {
  name: "PlacePath",
  tagline: "Your Placement Journey. Connected. Intelligent. Limitless.",
  subheadline:
    "One intelligent ecosystem connecting placement opportunities, company insights, interview experiences and personalized preparation.",
  badge: "Smarter Placements. Stronger You.",
};

/**
 * All 13 core modules of the PlacePath ecosystem.
 * Displayed in the Module Constellation, Feature Previews, and Command Palette.
 */
export const PLACEPATH_MODULES: PlacePathModule[] = [
  {
    id: "interview-memory-bank",
    name: "Interview Memory Bank",
    shortName: "Memory Bank",
    tagline: "Structured archive of real campus interview rounds and questions.",
    description:
      "Search verified round-by-round interview logs tagged by company, role, difficulty, and topic.",
    category: "student",
    iconName: "BookOpen",
    previewHighlights: [
      "Round-by-round question breakdowns",
      "Filter by company, role, and DSA/CS topic",
      "Linked to verified student experiences",
    ],
  },
  {
    id: "placement-evidence-builder",
    name: "Placement Evidence Builder",
    shortName: "Evidence Builder",
    tagline: "Turn projects, internships, and practice into verifiable proof.",
    description:
      "Package GitHub commits, architecture notes, and assessments into recruiter-ready skill evidence.",
    category: "student",
    iconName: "FileCheck2",
    previewHighlights: [
      "Structured project & impact cards",
      "Skill-mapped proof for technical rounds",
      "Exportable portfolio link for drives",
    ],
  },
  {
    id: "peer-skill-exchange",
    name: "Peer Skill Exchange",
    shortName: "Peer Exchange",
    tagline: "Learn. Teach. Grow with seniors and peers across campus.",
    description:
      "Match with placed seniors and domain peers for mock interviews, code reviews, and study pods.",
    category: "student",
    iconName: "Users",
    previewHighlights: [
      "1:1 peer mock interview matching",
      "Senior mentorship office hours",
      "Collaborative topic sprints",
    ],
  },
  {
    id: "coordinator-hub",
    name: "Coordinator Hub",
    shortName: "Coordinator Hub",
    tagline: "Unified command center for campus placement cells.",
    description:
      "Manage company drives, eligibility rules, shortlists, and student communications without spreadsheets.",
    category: "coordinator",
    iconName: "ShieldCheck",
    previewHighlights: [
      "Automated CGPA & branch eligibility filters",
      "Drive timeline & slot orchestration",
      "Instant shortlist & announcement dispatch",
    ],
  },
  {
    id: "contribution-reputation",
    name: "Contribution & Reputation System",
    shortName: "Reputation",
    tagline: "Reward verified knowledge sharing and peer mentorship.",
    description:
      "Earn campus credibility for submitting accurate interview logs, hosting mocks, and helping juniors.",
    category: "student",
    iconName: "Award",
    previewHighlights: [
      "Verified contributor badges",
      "Mentor impact & helpfulness score",
      "Campus leaderboard for knowledge sharing",
    ],
  },
  {
    id: "placement-intelligence-dashboard",
    name: "Placement Intelligence Dashboard",
    shortName: "Intelligence",
    tagline: "Real-time visibility across batches, skills, and hiring trends.",
    description:
      "Track batch readiness, skill demand shifts, and historical conversion funnels in one analytical view.",
    category: "intelligence",
    iconName: "BarChart3",
    previewHighlights: [
      "Batch-wise readiness distribution",
      "Skill demand vs. student supply gaps",
      "Department & role conversion trends",
    ],
  },
  {
    id: "placement-readiness-passport",
    name: "Placement Readiness Passport",
    shortName: "Readiness Passport",
    tagline: "Know where you stand before the drive begins.",
    description:
      "A dynamic readiness score combining DSA, core CS, aptitude, and verified project evidence.",
    category: "student",
    iconName: "BadgeCheck",
    previewHighlights: [
      "Role-specific readiness breakdown",
      "Strength & gap radar across core subjects",
      "Eligibility match indicator per company",
    ],
  },
  {
    id: "company-dna-profile",
    name: "Company DNA Profile",
    shortName: "Company DNA",
    tagline: "Decode how each recruiter evaluates campus talent.",
    description:
      "Deep profiles covering hiring bar, preferred tech stack, compensation bands, and round weights.",
    category: "intelligence",
    iconName: "Building2",
    previewHighlights: [
      "Round structure & weightage breakdown",
      "Core CS vs. DSA emphasis index",
      "Past campus visit & role history",
    ],
  },
  {
    id: "smart-placement-alerts",
    name: "Smart Placement Alerts",
    shortName: "Smart Alerts",
    tagline: "Never miss a drive, deadline, or eligibility update.",
    description:
      "Targeted notifications triggered by your eligibility profile, target companies, and roadmap milestones.",
    category: "student",
    iconName: "BellRing",
    previewHighlights: [
      "Eligibility-matched drive alerts",
      "Pre-placement talk & OA reminders",
      "Urgent shortlist & slot updates",
    ],
  },
  {
    id: "preparation-roadmap-generator",
    name: "Preparation Roadmap Generator",
    shortName: "Roadmap Gen",
    tagline: "Plan your success with adaptive week-by-week sprints.",
    description:
      "Generate a personalized prep plan aligned to your target roles, timeline, and current skill gaps.",
    category: "ai",
    iconName: "Route",
    previewHighlights: [
      "2-week to 12-week adaptive timelines",
      "Daily problem & topic checklists",
      "Auto-adjusts as readiness improves",
    ],
  },
  {
    id: "interview-pattern-evolution",
    name: "Interview Pattern Evolution",
    shortName: "Pattern Evolution",
    tagline: "Spot how company assessments shift year over year.",
    description:
      "Visualize emerging question topics, round format changes, and difficulty trends across hiring cycles.",
    category: "intelligence",
    iconName: "TrendingUp",
    previewHighlights: [
      "Year-over-year topic frequency shifts",
      "New AI/system-design round detection",
      "Seasonal campus hiring insights",
    ],
  },
  {
    id: "interview-experience-verification",
    name: "Interview Experience Verification",
    shortName: "Experience Verify",
    tagline: "Keep campus interview data trustworthy and noise-free.",
    description:
      "Coordinator and peer-assisted verification ensures submitted experiences reflect real campus rounds.",
    category: "coordinator",
    iconName: "CheckCircle2",
    previewHighlights: [
      "Drive-linked submission checks",
      "Duplicate & spam filtering",
      "Verified badge on authentic reports",
    ],
  },
  {
    id: "pathai-assistant",
    name: "PathAI – Personal Placement Assistant",
    shortName: "PathAI",
    tagline: "Your 24/7 intelligent placement co-pilot.",
    description:
      "Ask about company eligibility, generate prep sprints, analyze skill gaps, and query interview patterns.",
    category: "ai",
    iconName: "Sparkles",
    previewHighlights: [
      "Natural-language eligibility & prep Q&A",
      "Context-aware roadmap recommendations",
      "Connected to Interview Memory Bank & Company DNA",
    ],
  },
];

export const NAV_MENUS: NavMenuGroup[] = [
  { id: "home", label: "Home", href: "#top" },
  {
    id: "features",
    label: "Features",
    items: [
      {
        label: "Interview Memory Bank",
        description: "Real campus interview logs & round breakdowns",
        href: "#features",
        previewModuleId: "interview-memory-bank",
      },
      {
        label: "Readiness Passport",
        description: "Dynamic skill & eligibility standing",
        href: "#features",
        previewModuleId: "placement-readiness-passport",
      },
      {
        label: "Peer Skill Exchange",
        description: "Mock interviews & peer mentorship",
        href: "#features",
        previewModuleId: "peer-skill-exchange",
      },
      {
        label: "Coordinator Hub",
        description: "Placement drive & eligibility management",
        href: "#ecosystem",
        previewModuleId: "coordinator-hub",
      },
      {
        label: "Placement Intelligence",
        description: "Batch trends & hiring analytics",
        href: "#features",
        previewModuleId: "placement-intelligence-dashboard",
      },
      {
        label: "Roadmap Generator",
        description: "Adaptive week-by-week prep sprints",
        href: "#features",
        previewModuleId: "preparation-roadmap-generator",
      },
      {
        label: "PathAI",
        description: "Personal placement co-pilot",
        href: "#pathai",
        previewModuleId: "pathai-assistant",
      },
    ],
  },
  {
    id: "dashboards",
    label: "Dashboards",
    items: [
      {
        label: "Student Dashboard",
        description: "Readiness Passport, alerts & prep roadmap",
        previewDashboard: "student",
      },
      {
        label: "Coordinator Dashboard",
        description: "Drive orchestration, verification & shortlists",
        previewDashboard: "coordinator",
      },
      {
        label: "Institutional Insights",
        description: "Batch trends, skill demand & outcomes",
        previewDashboard: "institutional",
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    items: [
      {
        label: "Student Guide",
        description: "7-step placement workflow on PlacePath",
        href: "#how-it-works",
      },
      {
        label: "Interview Patterns",
        description: "Explore how campus assessments evolve",
        href: "#ecosystem",
        previewModuleId: "interview-pattern-evolution",
      },
      {
        label: "FAQ",
        description: "Common questions & early-access details",
        href: "#final-cta",
      },
      {
        label: "Contact",
        description: "Reach the PlacePath team",
        href: "/contact",
      },
    ],
  },
  { id: "about", label: "About", href: "#ecosystem" },
];

export const HERO_FLOATING_CARDS: FloatingCampusCard[] = [
  {
    id: "top-companies",
    title: "Top Companies",
    metric: "48+ Profiles (Illustrative)",
    sublabel: "Company DNA & round weights",
    accent: "blue",
    positionClass: "top-4 left-2 sm:left-4",
    delay: 0,
  },
  {
    id: "placement-insights",
    title: "Placement Insights",
    metric: "Live Skill Trends (Illustrative)",
    sublabel: "Pattern Evolution Engine",
    accent: "cyan",
    positionClass: "top-16 right-2 sm:right-4",
    delay: 0.6,
  },
  {
    id: "active-students",
    title: "Active Students",
    metric: "1,240+ Peers (Illustrative)",
    sublabel: "Peer Skill Exchange pods",
    accent: "violet",
    positionClass: "bottom-24 left-2 sm:left-6",
    delay: 1.2,
  },
  {
    id: "interview-reports",
    title: "Interview Reports",
    metric: "320+ Verified (Illustrative)",
    sublabel: "Interview Memory Bank",
    accent: "blue",
    positionClass: "bottom-28 right-2 sm:right-6",
    delay: 1.8,
  },
  {
    id: "placement-success",
    title: "Placement Success",
    metric: "92% Readiness (Illustrative)",
    sublabel: "Readiness Passport Index",
    accent: "cyan",
    positionClass: "bottom-3 left-1/2 -translate-x-1/2",
    delay: 2.3,
  },
];

export const FEATURE_CARDS: FeatureCardItem[] = [
  {
    id: "feat-memory-bank",
    moduleId: "interview-memory-bank",
    title: "Interview Memory Bank",
    description: "Learn from real interview experiences.",
    iconName: "BookOpen",
    badge: "Planned Module Preview",
    previewSummary:
      "Browse structured campus interview rounds submitted by verified seniors, complete with coding prompts, system design follow-ups, and hiring tips.",
    previewMetrics: [
      { label: "Sample Logs", value: "320+ (Illustrative)", isIllustrative: true },
      { label: "Verification", value: "Drive-Linked Check" },
      { label: "Tagging", value: "Company · Role · Topic" },
    ],
    actionType: "preview",
  },
  {
    id: "feat-readiness-passport",
    moduleId: "placement-readiness-passport",
    title: "AI Readiness Passport",
    description: "Know where you stand.",
    iconName: "BadgeCheck",
    badge: "Planned Module Preview",
    previewSummary:
      "A living readiness credential that maps your DSA, core CS, aptitude, and Placement Evidence against target Company DNA profiles.",
    previewMetrics: [
      { label: "Readiness Score", value: "84 / 100 (Illustrative)", isIllustrative: true },
      { label: "Skill Pillars", value: "DSA · CS · Projects" },
      { label: "Eligibility Sync", value: "Automated" },
    ],
    actionType: "preview",
  },
  {
    id: "feat-peer-exchange",
    moduleId: "peer-skill-exchange",
    title: "Peer Skill Exchange",
    description: "Learn. Teach. Grow.",
    iconName: "Users",
    badge: "Planned Module Preview",
    previewSummary:
      "Pair up with peers and placed seniors for mock interviews, resume critiques, and collaborative sprints—powered by Contribution & Reputation.",
    previewMetrics: [
      { label: "Active Pods", value: "36 Study Pods (Illustrative)", isIllustrative: true },
      { label: "Format", value: "1:1 Mocks & Reviews" },
      { label: "Incentive", value: "Reputation Badges" },
    ],
    actionType: "preview",
  },
  {
    id: "feat-placement-analytics",
    moduleId: "placement-intelligence-dashboard",
    title: "Placement Analytics",
    description: "Discover placement insights.",
    iconName: "BarChart3",
    badge: "Planned Module Preview",
    previewSummary:
      "Spot rising skill demands, track Interview Pattern Evolution across hiring seasons, and benchmark batch-level readiness.",
    previewMetrics: [
      { label: "Pattern Tracking", value: "Multi-Cycle (Illustrative)", isIllustrative: true },
      { label: "Scope", value: "Batch & Department" },
      { label: "Signals", value: "Skill Gap Heatmaps" },
    ],
    actionType: "preview",
  },
  {
    id: "feat-prep-roadmap",
    moduleId: "preparation-roadmap-generator",
    title: "Preparation Roadmap",
    description: "Plan your success.",
    iconName: "Route",
    badge: "Planned Module Preview",
    previewSummary:
      "Turn your target companies and available weeks into an adaptive sprint schedule linking directly to Memory Bank questions.",
    previewMetrics: [
      { label: "Sprint Horizon", value: "2–12 Weeks (Illustrative)", isIllustrative: true },
      { label: "Adaptation", value: "Gap-Driven" },
      { label: "Co-Pilot", value: "PathAI Integrated" },
    ],
    actionType: "preview",
  },
  {
    id: "feat-explore-all",
    moduleId: "all-modules",
    title: "Explore All Features",
    description: "Discover the complete PlacePath ecosystem.",
    iconName: "Compass",
    badge: "13 Connected Modules",
    previewSummary:
      "Jump to the full Ecosystem Constellation to explore how all 13 PlacePath modules connect students, coordinators, and institutions.",
    previewMetrics: [
      { label: "Total Modules", value: "13 Connected" },
      { label: "Ecosystems", value: "Student · Coord · Inst" },
    ],
    actionType: "scroll",
    targetId: "ecosystem",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discover Opportunities",
    description: "Track upcoming campus drives and Company DNA profiles in one feed.",
    iconName: "Search",
  },
  {
    step: "02",
    title: "Check Eligibility",
    description: "Instantly verify CGPA, branch, and backlog criteria via Smart Alerts.",
    iconName: "CheckSquare",
  },
  {
    step: "03",
    title: "Identify Skill Gaps",
    description: "Benchmark your Readiness Passport against target role expectations.",
    iconName: "Target",
  },
  {
    step: "04",
    title: "Prepare Intelligently",
    description: "Follow an adaptive Roadmap Generator sprint backed by PathAI.",
    iconName: "Sparkles",
  },
  {
    step: "05",
    title: "Learn With Peers",
    description: "Practice mocks and build Placement Evidence in Peer Skill Exchange.",
    iconName: "Users",
  },
  {
    step: "06",
    title: "Crack Interviews",
    description: "Enter every round armed with Interview Memory Bank insights.",
    iconName: "Award",
  },
  {
    step: "07",
    title: "Share Experiences",
    description: "Submit verified interview logs to earn Reputation and guide juniors.",
    iconName: "Share2",
  },
];

export const ECOSYSTEM_PILLARS: EcosystemPillar[] = [
  {
    id: "student-ecosystem",
    title: "Student Ecosystem",
    subtitle: "Clarity, structure, and momentum from day one of placement season.",
    accent: "blue",
    capabilities: [
      "Personalized Placement Readiness Passport",
      "Company DNA & Interview Pattern intelligence",
      "Adaptive Preparation Roadmap Generator",
      "Peer Skill Exchange & senior mock pods",
      "Interview Memory Bank & Evidence Builder",
    ],
    dashboardPreviewId: "student",
  },
  {
    id: "coordinator-ecosystem",
    title: "Coordinator Ecosystem",
    subtitle: "Replace fragmented spreadsheets with a unified placement command center.",
    accent: "cyan",
    capabilities: [
      "End-to-end placement drive management",
      "Automated eligibility & shortlist tracking",
      "Interview Experience Verification workflow",
      "Real-time student readiness & drive analytics",
    ],
    dashboardPreviewId: "coordinator",
  },
  {
    id: "institutional-insights",
    title: "Institutional Insights",
    subtitle: "Turn multi-year campus placement data into strategic academic action.",
    accent: "violet",
    capabilities: [
      "Batch-wise readiness & placement trends",
      "Recruiter skill demand vs. curriculum analysis",
      "Historical company & role conversion patterns",
      "Institutional preparation & intervention insights",
    ],
    dashboardPreviewId: "institutional",
  },
];

export const DASHBOARD_PREVIEWS: Record<
  "student" | "coordinator" | "institutional",
  DashboardPreviewData
> = {
  student: {
    id: "student",
    title: "Student Dashboard Preview",
    roleLabel: "Illustrative Student View",
    summary:
      "Brings together your Readiness Passport, Smart Placement Alerts, and active 2-week Roadmap Generator sprint.",
    metrics: [
      { label: "Readiness Score (Illustrative)", value: "84%", delta: "+6% this month" },
      { label: "Eligible Drives (Illustrative)", value: "14 Active", delta: "3 closing soon" },
      { label: "Evidence Items (Illustrative)", value: "5 Verified", delta: "2 peer-reviewed" },
    ],
    highlights: [
      "Next Sprint: Dynamic Programming & OS Concurrency",
      "Recommended Mock: CloudScale Backend Pattern",
      "PathAI Co-Pilot ready for instant eligibility checks",
    ],
  },
  coordinator: {
    id: "coordinator",
    title: "Coordinator Dashboard Preview",
    roleLabel: "Illustrative Placement Cell View",
    summary:
      "Centralizes drive scheduling, automated eligibility filtering, and Interview Experience Verification.",
    metrics: [
      { label: "Active Drives (Illustrative)", value: "18", delta: "4 shortlists pending" },
      { label: "Verified Logs (Illustrative)", value: "94%", delta: "Experience Verification" },
      { label: "Student Engagement (Illustrative)", value: "89%", delta: "Active in prep pods" },
    ],
    highlights: [
      "One-click eligibility export & Smart Alert broadcast",
      "Pending verification queue for recent OA submissions",
      "Automated conflict detection for interview slots",
    ],
  },
  institutional: {
    id: "institutional",
    title: "Institutional Insights Preview",
    roleLabel: "Illustrative Dean / T&P Analytics View",
    summary:
      "Surfaces batch-wise readiness curves, emerging recruiter skill demand, and year-over-year pattern shifts.",
    metrics: [
      { label: "Batch Readiness (Illustrative)", value: "78%", delta: "+11% vs last cycle" },
      { label: "Top Skill Gap (Illustrative)", value: "System Design", delta: "Targeted workshops" },
      { label: "Recruiter Retention (Illustrative)", value: "86%", delta: "Multi-year partners" },
    ],
    highlights: [
      "Department-level readiness heatmap before Tier-1 drives",
      "Interview Pattern Evolution: +24% shift to practical debugging",
      "Curriculum alignment recommendations for upcoming semester",
    ],
  },
};

export const SAMPLE_ALERTS: SampleAlert[] = [
  {
    id: "alert-1",
    title: "CloudScale Systems — Eligibility Match",
    detail: "SDE Intern/FTE drive opens Friday. Your illustrative profile meets all criteria.",
    time: "10m ago",
    type: "drive",
  },
  {
    id: "alert-2",
    title: "Interview Pattern Shift Detected",
    detail: "FinEdge Labs added a 20-min API debugging segment in Round 2.",
    time: "2h ago",
    type: "pattern",
  },
  {
    id: "alert-3",
    title: "Roadmap Sprint Reminder",
    detail: "2 Graph DP problems remaining in your Week 1 Readiness milestone.",
    time: "1d ago",
    type: "roadmap",
  },
];

export const PATHAI_SUGGESTED_PROMPTS: string[] = [
  "Which companies am I eligible for?",
  "Give me a 2-week preparation plan.",
  "Tell me about company interview patterns.",
  "Analyze my skills.",
];
