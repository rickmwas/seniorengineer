export type LensId =
  | "overview"
  | "engineering"
  | "leadership"
  | "product"
  | "design"
  | "reliability"
  | "communication";

export type EvidenceStatus =
  | "verified"
  | "in-progress"
  | "planned"
  | "historical"
  | "private";

export type EvidenceVisibility = "public" | "private" | "sanitised";

export type EvidenceKind =
  | "repository"
  | "demo"
  | "diagram"
  | "test"
  | "document"
  | "screenshot"
  | "decision"
  | "result";

export type EvidenceItem = {
  id: string;
  title: string;
  summary: string;
  kind: EvidenceKind;
  status: EvidenceStatus;
  projectId?: string;
  lenses: LensId[];
  /** Optional lens-specific framing angle when surfacing the same item under different lenses. */
  lensAngles?: Partial<Record<LensId, string>>;
  href?: string;
  visibility: EvidenceVisibility;
  /** Explicit provenance or verification note. */
  verificationNote?: string;
};

export type DecisionRecord = {
  id: string;
  title: string;
  context: string;
  constraints: string[];
  alternatives: string[];
  decision: string;
  tradeoffs: string[];
  resultOrStatus: string;
};

export type Project = {
  id: string;
  name: string;
  oneLineProblem: string;
  summary: string;
  role: string;
  team?: string;
  period?: string;
  status: EvidenceStatus;
  visibility: EvidenceVisibility;
  /** Distinguishes individual work from team work. */
  personalContribution: string[];
  teamContribution?: string[];
  problem: string;
  constraints: string[];
  approach: string[];
  decisions: DecisionRecord[];
  evidenceIds: string[];
  outcomes: string[];
  limitations: string[];
  publicLinks: { label: string; href: string }[];
  lenses: LensId[];
  isSamplePlaceholder?: boolean;
};

export type LensDefinition = {
  id: LensId;
  index: string;
  label: string;
  question: string;
  description: string;
  priorityKinds: EvidenceKind[];
  recommendedRoutes: { label: string; href: string; reason: string }[];
};

export type ResolvedBriefingItem = {
  evidence: EvidenceItem;
  project?: Project;
  framingAngle: string;
  emphasis: "primary" | "supporting";
};

export type BriefingSequence = {
  requestedLens: string | null | undefined;
  activeLens: LensId;
  fellBackToOverview: boolean;
  lensDefinition: LensDefinition;
  featuredProjects: Project[];
  items: ResolvedBriefingItem[];
  recommendedRoutes: { label: string; href: string; reason: string }[];
};
