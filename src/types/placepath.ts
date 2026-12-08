export type ModuleCategory = "student" | "coordinator" | "intelligence" | "ai";

export interface PlacePathModule {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  category: ModuleCategory;
  iconName: string;
  previewHighlights: string[];
}

export interface FeatureCardItem {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  iconName: string;
  badge: string;
  previewSummary: string;
  previewMetrics: { label: string; value: string; isIllustrative?: boolean }[];
  actionType: "preview" | "scroll";
  targetId?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  iconName: string;
}

export interface EcosystemPillar {
  id: string;
  title: string;
  subtitle: string;
  accent: "blue" | "cyan" | "violet";
  capabilities: string[];
  dashboardPreviewId: "student" | "coordinator" | "institutional";
}

export interface DashboardPreviewData {
  id: "student" | "coordinator" | "institutional";
  title: string;
  roleLabel: string;
  summary: string;
  metrics: { label: string; value: string; delta: string }[];
  highlights: string[];
}

export interface SampleAlert {
  id: string;
  title: string;
  detail: string;
  time: string;
  type: "drive" | "roadmap" | "pattern";
}

export interface FloatingCampusCard {
  id: string;
  title: string;
  metric: string;
  sublabel: string;
  accent: "blue" | "cyan" | "violet";
  positionClass: string;
  delay: number;
}

export interface NavDropdownItem {
  label: string;
  description: string;
  href?: string;
  previewDashboard?: "student" | "coordinator" | "institutional";
  previewModuleId?: string;
}

export interface NavMenuGroup {
  id: string;
  label: string;
  href?: string;
  items?: NavDropdownItem[];
}
