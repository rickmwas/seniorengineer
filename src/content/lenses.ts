import type { LensDefinition } from "@/lib/briefing/types";

export const LENSES: readonly LensDefinition[] = [
  {
    id: "overview",
    index: "01",
    label: "Overview",
    question: "Show me the whole picture.",
    description:
      "Balanced route through identity, flagship projects, leadership, engineering and contact.",
    priorityKinds: ["document", "diagram", "decision", "screenshot", "test", "repository", "demo", "result"],
    recommendedRoutes: [
      { label: "TotoAfya Dossier", href: "/work/totoafya", reason: "Flagship multi-surface & privacy-sensitive case study" },
      { label: "Engineering Lab", href: "/engineering", reason: "Architecture, offline sync & security boundaries (next slice)" },
      { label: "Team Room", href: "/team-room", reason: "Ownership, handoffs & collaboration evidence (next slice)" },
    ],
  },
  {
    id: "engineering",
    index: "02",
    label: "Engineering",
    question: "Can you build and reason about real systems?",
    description:
      "Architecture, implementation, APIs, data, testing, security and deployment.",
    priorityKinds: ["diagram", "repository", "test", "decision", "document", "demo", "screenshot", "result"],
    recommendedRoutes: [
      { label: "TotoAfya: Inspect", href: "/work/totoafya#inspect", reason: "Offline mutation queue & security investigation" },
      { label: "Engineering Lab", href: "/engineering", reason: "System boundaries & API contracts (next slice)" },
    ],
  },
  {
    id: "leadership",
    index: "03",
    label: "Leadership",
    question: "Can you help a team move work forward?",
    description:
      "Ownership, collaboration, workstreams, decisions, blockers, delivery and reflection.",
    priorityKinds: ["decision", "document", "result", "diagram", "test", "repository", "demo", "screenshot"],
    recommendedRoutes: [
      { label: "Team Room", href: "/team-room", reason: "Workstreams, handoffs & decision records (next slice)" },
      { label: "TotoAfya: Ownership", href: "/work/totoafya#ownership", reason: "Personal vs. team boundaries" },
    ],
  },
  {
    id: "product",
    index: "04",
    label: "Product",
    question: "Can you think beyond the feature?",
    description:
      "User problem, research, requirements, prioritisation, trade-offs and outcomes.",
    priorityKinds: ["document", "decision", "screenshot", "demo", "result", "diagram", "test", "repository"],
    recommendedRoutes: [
      { label: "TotoAfya: Understand", href: "/work/totoafya#understand", reason: "Problem framing under clinical & connectivity constraints" },
      { label: "Thinking Studio", href: "/thinking-studio", reason: "Product decision records (next slice)" },
    ],
  },
  {
    id: "design",
    index: "05",
    label: "Design",
    question: "Do you care how people experience software?",
    description:
      "Interaction design, information architecture, visual decisions and accessibility.",
    priorityKinds: ["screenshot", "demo", "document", "decision", "diagram", "result", "test", "repository"],
    recommendedRoutes: [
      { label: "TotoAfya: Experience", href: "/work/totoafya#experience", reason: "Mother & nurse/facility surface walkthroughs" },
    ],
  },
  {
    id: "reliability",
    index: "06",
    label: "Reliability",
    question: "Do you take responsibility when things get difficult?",
    description:
      "Failure modes, security reviews, incident thinking, testing, recovery and operational limits.",
    priorityKinds: ["test", "diagram", "decision", "document", "repository", "result", "demo", "screenshot"],
    recommendedRoutes: [
      { label: "TotoAfya: Verification & Limits", href: "/work/totoafya#verification", reason: "Honest operational status & security investigation" },
    ],
  },
  {
    id: "communication",
    index: "07",
    label: "Communication",
    question: "Can you make complex work understandable?",
    description:
      "Documentation, explanation, presentations, decision records and teaching.",
    priorityKinds: ["document", "decision", "diagram", "result", "demo", "screenshot", "test", "repository"],
    recommendedRoutes: [
      { label: "TotoAfya Dossier", href: "/work/totoafya", reason: "Structured technical & product explanation" },
      { label: "Field Notes", href: "/field-notes", reason: "Technical writing & explanations (next slice)" },
    ],
  },
];
