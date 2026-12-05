export const PROFILE = {
  name: "Erick Mwangi",
  monogram: "EM",
  roleLabel: "SOFTWARE ENGINEER / TECHNICAL LEAD",
  headline: "I build the systems behind useful software.",
  supportingStatement:
    "Backend, product engineering, security and team delivery.",
  links: {
    github: null as string | null,
    linkedin: null as string | null,
    email: null as string | null,
    cv: null as string | null,
  },
} as const;

export const CAPABILITY_DIMENSIONS = [
  {
    id: "engineer",
    label: "Engineering",
    detail: "backend, APIs, data, frontend and security.",
    lens: "engineering" as const,
  },
  {
    id: "leader",
    label: "Leadership",
    detail: "ownership, coordination, decisions and delivery.",
    lens: "leadership" as const,
  },
  {
    id: "thinker",
    label: "Product",
    detail: "problem framing, constraints and prioritisation.",
    lens: "product" as const,
  },
  {
    id: "designer",
    label: "Design",
    detail: "interaction, information architecture and usability.",
    lens: "design" as const,
  },
  {
    id: "operator",
    label: "Reliability",
    detail: "testing, failure handling and recovery.",
    lens: "reliability" as const,
  },
  {
    id: "communicator",
    label: "Communication",
    detail: "documentation and technical explanation.",
    lens: "communication" as const,
  },
] as const;
