export const ALLOWLISTED_ROUTES = [
  "/",
  "/work",
  "/work/totoafya",
  "/work/totoafya#understand",
  "/work/totoafya#experience",
  "/work/totoafya#inspect",
  "/work/totoafya#ownership",
  "/work/totoafya#verification",
  "/work/kilimoiq",
  "/work/unpreset-pay",
  "/about",
  "/#work",
  "/#contact",
] as const;

export type AllowlistedRoute = (typeof ALLOWLISTED_ROUTES)[number];

export type GuideToolName =
  | "search_projects"
  | "get_project_summary"
  | "get_project_contribution"
  | "search_evidence"
  | "compare_projects"
  | "navigate_to"
  | "build_guided_tour"
  | "get_contact_links"
  | "unknown";

export type GuideSource = {
  label: string;
  href: AllowlistedRoute;
};

export type GuideAction =
  | { kind: "navigate"; label: string; href: AllowlistedRoute }
  | { kind: "prompt"; label: string; prompt: string }
  | { kind: "tour"; label: string; topic: string };

export type GuideTourStop = {
  title: string;
  summary: string;
  href: AllowlistedRoute;
  ctaLabel: string;
};

export type GuideResponse = {
  toolUsed: GuideToolName;
  message: string;
  sources: GuideSource[];
  actions: GuideAction[];
  suggestedQuestions?: string[];
  tour?: {
    topic: string;
    stops: GuideTourStop[];
  };
  isUnknown?: boolean;
};

export const STARTER_PROMPTS = [
  "Show me the strongest engineering work",
  "How have I led teams?",
  "Walk me through TotoAfya",
  "Find a project involving payments",
] as const;
