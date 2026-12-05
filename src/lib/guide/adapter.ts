import { EVIDENCE_ITEMS } from "@/content/evidence";
import { LENSES } from "@/content/lenses";
import { PROFILE } from "@/content/profile";
import { PROJECTS } from "@/content/projects";
import { resolveBriefing } from "@/lib/briefing/resolver";
import type { EvidenceItem, LensId, Project } from "@/lib/briefing/types";
import {
  filterPublicEvidence,
  filterPublicProjects,
} from "@/lib/briefing/visibility";
import {
  ALLOWLISTED_ROUTES,
  type AllowlistedRoute,
  type GuideAction,
  type GuideResponse,
  type GuideSource,
  type GuideTourStop,
} from "./types";

const publicProjects = filterPublicProjects(PROJECTS);
const publicEvidence = filterPublicEvidence(EVIDENCE_ITEMS);

const STOP_WORDS = new Set([
  "the", "and", "for", "are", "but", "not", "you", "all", "can", "was",
  "one", "our", "out", "has", "his", "how", "its", "may", "new", "now",
  "see", "two", "who", "did", "get", "what", "with", "this", "that",
  "from", "they", "will", "have", "been", "more", "when", "some", "them",
  "than", "into", "only", "about", "which", "their", "there", "would",
  "could", "should", "tell", "show", "find", "does", "erick",
]);

function extractTerms(query: string): string[] {
  return query
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((term) => term.length >= 3 && !STOP_WORDS.has(term));
}

export function isAllowlistedRoute(route: string): route is AllowlistedRoute {
  return (ALLOWLISTED_ROUTES as readonly string[]).includes(route);
}

function toSafeRoute(
  candidate: string | undefined,
  fallback: AllowlistedRoute = "/work",
): AllowlistedRoute {
  if (candidate && isAllowlistedRoute(candidate)) {
    return candidate;
  }
  return fallback;
}

function findProject(projectId: string): Project | undefined {
  return publicProjects.find(
    (p) => p.id.toLowerCase() === projectId.trim().toLowerCase(),
  );
}

export function searchProjects(query: string, lensFilter?: LensId): GuideResponse {
  const q = query.trim().toLowerCase();

  if (lensFilter) {
    const briefing = resolveBriefing({
      requestedLens: lensFilter,
      lenses: LENSES,
      projects: publicProjects,
      evidence: publicEvidence,
    });
    const matched = briefing.featuredProjects.filter((p) =>
      p.lenses.includes(lensFilter),
    );
    const top = matched[0] ?? briefing.featuredProjects[0];

    if (!top) {
      return {
        toolUsed: "search_projects",
        message: "No verified projects match that focus right now.",
        sources: [{ label: "All work", href: "/work" }],
        actions: [{ kind: "navigate", label: "Browse all work", href: "/work" }],
        isUnknown: true,
      };
    }

    return {
      toolUsed: "search_projects",
      message: `${matched.map((p) => p.name).join(" and ")} highlight ${briefing.lensDefinition.label.toLowerCase()} work. ${top.name} is the primary example: ${top.oneLineProblem}`,
      sources: matched.slice(0, 3).map((p) => ({
        label: p.name,
        href: toSafeRoute(`/work/${p.id}`),
      })),
      actions: [
        {
          kind: "navigate",
          label: `Open ${top.name}`,
          href: toSafeRoute(`/work/${top.id}`),
        },
        {
          kind: "tour",
          label: `Tour ${briefing.lensDefinition.label.toLowerCase()}`,
          topic: lensFilter,
        },
      ],
    };
  }

  const terms = extractTerms(q);
  const hits =
    terms.length === 0
      ? []
      : publicProjects.filter((project) => {
          const haystack = [
            project.name,
            project.oneLineProblem,
            project.summary,
            project.role,
            ...project.personalContribution,
            ...project.approach,
          ]
            .join(" ")
            .toLowerCase();
          return terms.some((term) => haystack.includes(term));
        });

  if (hits.length === 0) {
    return {
      toolUsed: "search_projects",
      message:
        "No verified project in the current registry matches that query. You can inspect TotoAfya, KilimoIQ, or Unpreset Pay.",
      sources: [{ label: "Work index", href: "/work" }],
      actions: [
        { kind: "navigate", label: "Explore work", href: "/work" },
        { kind: "navigate", label: "Open TotoAfya", href: "/work/totoafya" },
      ],
      isUnknown: true,
    };
  }

  const primary = hits[0];
  if (!primary) {
    return {
      toolUsed: "search_projects",
      message: "No verified project in the current registry matches that query.",
      sources: [{ label: "Work index", href: "/work" }],
      actions: [{ kind: "navigate", label: "Explore work", href: "/work" }],
      isUnknown: true,
    };
  }
  return {
    toolUsed: "search_projects",
    message: `Found ${hits.length} verified ${hits.length === 1 ? "project" : "projects"}: ${primary.name} — ${primary.oneLineProblem}`,
    sources: hits.slice(0, 3).map((p) => ({
      label: p.name,
      href: toSafeRoute(`/work/${p.id}`),
    })),
    actions: hits.slice(0, 2).map((p) => ({
      kind: "navigate" as const,
      label: `Open ${p.name}`,
      href: toSafeRoute(`/work/${p.id}`),
    })),
  };
}

export function getProjectSummary(projectId: string): GuideResponse {
  const project = findProject(projectId);
  if (!project) {
    return {
      toolUsed: "get_project_summary",
      message:
        "That project is not in the verified public portfolio registry yet.",
      sources: [{ label: "Work index", href: "/work" }],
      actions: [{ kind: "navigate", label: "View verified projects", href: "/work" }],
      isUnknown: true,
    };
  }

  const statusNote =
    project.status === "in-progress"
      ? "Currently in progress."
      : project.status === "historical"
        ? "Historical prototype."
        : "Planned.";

  return {
    toolUsed: "get_project_summary",
    message: `${project.summary} ${statusNote}`,
    sources: [
      { label: `${project.name} dossier`, href: toSafeRoute(`/work/${project.id}`) },
    ],
    actions: [
      {
        kind: "navigate",
        label: `Open ${project.name}`,
        href: toSafeRoute(`/work/${project.id}`),
      },
      {
        kind: "prompt",
        label: `What did Erick own on ${project.name}?`,
        prompt: `What did Erick personally own on ${project.name}?`,
      },
    ],
  };
}

export function getProjectContribution(projectId: string): GuideResponse {
  const project = findProject(projectId);
  if (!project) {
    return {
      toolUsed: "get_project_contribution",
      message:
        "Personal contribution details are not available because that project is not in the verified registry.",
      sources: [{ label: "Work index", href: "/work" }],
      actions: [{ kind: "navigate", label: "View verified projects", href: "/work" }],
      isUnknown: true,
    };
  }

  const owned = project.personalContribution.join(" ");
  const team = project.teamContribution?.length
    ? ` Collaborators contributed: ${project.teamContribution.join(" ")}`
    : "";

  return {
    toolUsed: "get_project_contribution",
    message: `On ${project.name} (${project.role}): ${owned}${team}`,
    sources: [
      {
        label: `${project.name} ownership`,
        href:
          project.id === "totoafya"
            ? "/work/totoafya#ownership"
            : toSafeRoute(`/work/${project.id}`),
      },
    ],
    actions: [
      {
        kind: "navigate",
        label: `Inspect ${project.name}`,
        href:
          project.id === "totoafya"
            ? "/work/totoafya#ownership"
            : toSafeRoute(`/work/${project.id}`),
      },
    ],
  };
}

export function searchEvidence(query: string, projectId?: string): GuideResponse {
  const q = query.trim().toLowerCase();
  const pool = projectId
    ? publicEvidence.filter((e) => e.projectId === projectId)
    : publicEvidence;

  const terms = extractTerms(q);
  const hits: EvidenceItem[] =
    terms.length === 0
      ? []
      : pool.filter((item) => {
          const text = `${item.title} ${item.summary} ${item.kind}`.toLowerCase();
          return terms.some((term) => text.includes(term));
        });

  if (hits.length === 0) {
    return {
      toolUsed: "search_evidence",
      message:
        "No verified evidence record matches that query. You can inspect the project dossiers directly.",
      sources: [{ label: "Work index", href: "/work" }],
      actions: [{ kind: "navigate", label: "Open work index", href: "/work" }],
      isUnknown: true,
    };
  }

  const top = hits[0];
  if (!top) {
    return {
      toolUsed: "search_evidence",
      message:
        "No verified evidence record matches that query. You can inspect the project dossiers directly.",
      sources: [{ label: "Work index", href: "/work" }],
      actions: [{ kind: "navigate", label: "Open work index", href: "/work" }],
      isUnknown: true,
    };
  }
  return {
    toolUsed: "search_evidence",
    message: `${top.title}: ${top.summary}`,
    sources: hits.slice(0, 3).map((e) => ({
      label: e.title,
      href: toSafeRoute(e.href, "/work"),
    })),
    actions: [
      {
        kind: "navigate",
        label: "Inspect evidence",
        href: toSafeRoute(top.href, "/work"),
      },
    ],
  };
}

export function compareProjects(
  projectAId: string,
  projectBId: string,
  dimension = "engineering",
): GuideResponse {
  const a = findProject(projectAId);
  const b = findProject(projectBId);

  if (!a || !b) {
    return {
      toolUsed: "compare_projects",
      message:
        "I can only compare verified projects in the registry: TotoAfya, KilimoIQ, and Unpreset Pay.",
      sources: [{ label: "Work index", href: "/work" }],
      actions: [{ kind: "navigate", label: "View all work", href: "/work" }],
      isUnknown: true,
    };
  }

  return {
    toolUsed: "compare_projects",
    message: `Comparing ${a.name} and ${b.name} (${dimension}): ${a.name} focuses on ${a.role.toLowerCase()} (${a.status}), whereas ${b.name} focuses on ${b.role.toLowerCase()} (${b.status}).`,
    sources: [
      { label: a.name, href: toSafeRoute(`/work/${a.id}`) },
      { label: b.name, href: toSafeRoute(`/work/${b.id}`) },
    ],
    actions: [
      { kind: "navigate", label: `Open ${a.name}`, href: toSafeRoute(`/work/${a.id}`) },
      { kind: "navigate", label: `Open ${b.name}`, href: toSafeRoute(`/work/${b.id}`) },
    ],
  };
}

export function navigateTo(
  route: string,
  reason = "Opening the requested section.",
): GuideResponse {
  const safe = toSafeRoute(route, "/");
  return {
    toolUsed: "navigate_to",
    message: reason,
    sources: [{ label: safe, href: safe }],
    actions: [{ kind: "navigate", label: `Go to ${safe}`, href: safe }],
  };
}

export function buildGuidedTour(topic: string): GuideResponse {
  const t = topic.trim().toLowerCase();

  if (t.includes("totoafya") || t.includes("health") || t.includes("offline")) {
    const stops: GuideTourStop[] = [
      {
        title: "Problem & Surfaces",
        summary:
          "Separates mother-facing tracking and nurse/facility workflows for intermittent connectivity.",
        href: "/work/totoafya#understand",
        ctaLabel: "Open problem framing",
      },
      {
        title: "Offline Mutation Queue",
        summary:
          "Models offline writes as an explicit client queue rather than silent background caching.",
        href: "/work/totoafya#inspect",
        ctaLabel: "Inspect architecture",
      },
      {
        title: "Honest Limits & Recovery",
        summary:
          "Keeps code-level fixes separate from ongoing hosted database recovery and hardening.",
        href: "/work/totoafya#verification",
        ctaLabel: "View verification limits",
      },
    ];

    const firstStop = stops[0];
    return {
      toolUsed: "build_guided_tour",
      message:
        "Here is a 3-stop tour through TotoAfya covering surfaces, offline sync, and honest operational limits.",
      sources: stops.map((s) => ({ label: s.title, href: s.href })),
      actions: firstStop
        ? [{ kind: "navigate", label: "Start at Stop 1", href: firstStop.href }]
        : [],
      tour: { topic: "TotoAfya Walkthrough", stops },
    };
  }

  if (t.includes("lead") || t.includes("team")) {
    const stops: GuideTourStop[] = [
      {
        title: "TotoAfya Ownership",
        summary:
          "Personal architecture and security investigation boundaries alongside clinical collaborators.",
        href: "/work/totoafya#ownership",
        ctaLabel: "Inspect ownership",
      },
      {
        title: "KilimoIQ Team Delivery",
        summary:
          "Problem framing and scoping for a smallholder post-harvest hackathon team.",
        href: "/work/kilimoiq",
        ctaLabel: "Open KilimoIQ",
      },
    ];

    const firstStop = stops[0];
    return {
      toolUsed: "build_guided_tour",
      message:
        "Leadership evidence in the verified registry focuses on explicit ownership boundaries rather than titles alone. Follow this 2-stop tour to inspect personal vs. team scope.",
      sources: stops.map((s) => ({ label: s.title, href: s.href })),
      actions: firstStop
        ? [{ kind: "navigate", label: "Start at Stop 1", href: firstStop.href }]
        : [],
      tour: { topic: "Team & Leadership Scope", stops },
    };
  }

  const stops: GuideTourStop[] = [
    {
      title: "TotoAfya (Flagship)",
      summary:
        "Multi-surface maternal & child health workflows with explicit offline mutation queuing.",
      href: "/work/totoafya",
      ctaLabel: "Open TotoAfya",
    },
    {
      title: "Unpreset Pay",
      summary:
        "Payment lifecycle state machine, STK push callbacks, and idempotent webhook guards.",
      href: "/work/unpreset-pay",
      ctaLabel: "Open Unpreset Pay",
    },
    {
      title: "KilimoIQ",
      summary:
        "Field-constrained smallholder post-harvest intake and buyer matching prototype.",
      href: "/work/kilimoiq",
      ctaLabel: "Open KilimoIQ",
    },
  ];

  const firstStop = stops[0];
  return {
    toolUsed: "build_guided_tour",
    message:
      "Here is a 3-stop tour across the verified portfolio projects, starting with the flagship engineering work.",
    sources: stops.map((s) => ({ label: s.title, href: s.href })),
    actions: firstStop
      ? [{ kind: "navigate", label: "Start at TotoAfya", href: firstStop.href }]
      : [],
    tour: { topic: "Strongest Engineering Work", stops },
  };
}

export function getContactLinks(): GuideResponse {
  const available: GuideSource[] = [];
  if (PROFILE.links.email) available.push({ label: "Email", href: "/#contact" });
  if (PROFILE.links.github) available.push({ label: "GitHub", href: "/#contact" });
  if (PROFILE.links.linkedin) available.push({ label: "LinkedIn", href: "/#contact" });
  if (PROFILE.links.cv) available.push({ label: "Résumé", href: "/#contact" });

  if (available.length === 0) {
    return {
      toolUsed: "get_contact_links",
      message:
        "Public email, GitHub, LinkedIn, and CV links are pending owner confirmation in the evidence inventory. You can view the About & Contact page for current profile status.",
      sources: [{ label: "About & Contact", href: "/about" }],
      actions: [
        { kind: "navigate", label: "Open About & Contact", href: "/about" },
      ],
    };
  }

  return {
    toolUsed: "get_contact_links",
    message: "Verified contact and profile links are listed in the footer and About page.",
    sources: [{ label: "Contact section", href: "/#contact" }],
    actions: [{ kind: "navigate", label: "Go to Contact", href: "/#contact" }],
  };
}

/**
 * Deterministic natural-language router for the portfolio guide.
 * Maps visitor queries to allowlisted read-only tools without inventing facts.
 */
export function queryGuide(rawInput: string): GuideResponse {
  const input = rawInput.trim();
  if (!input) {
    return {
      toolUsed: "unknown",
      message: "Ask a question about Erick’s projects, architecture, leadership, or contact links.",
      sources: [{ label: "Work index", href: "/work" }],
      actions: [{ kind: "navigate", label: "Browse work", href: "/work" }],
    };
  }

  const q = input.toLowerCase();

  // Explicit unverified / out-of-registry items
  if (
    q.includes("timey") ||
    q.includes("terrasept") ||
    q.includes("kumksa") ||
    q.includes("award") ||
    q.includes("wrric") ||
    q.includes("salary") ||
    q.includes("phone")
  ) {
    return {
      toolUsed: "unknown",
      message:
        "That detail is not yet verified in the public portfolio registry (pending owner confirmation in the evidence inventory). I can show you the verified projects instead.",
      sources: [
        { label: "TotoAfya", href: "/work/totoafya" },
        { label: "KilimoIQ", href: "/work/kilimoiq" },
        { label: "Unpreset Pay", href: "/work/unpreset-pay" },
      ],
      actions: [{ kind: "navigate", label: "View verified work", href: "/work" }],
      isUnknown: true,
    };
  }

  // Contact / CV / links
  if (
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("github") ||
    q.includes("linkedin") ||
    q.includes("cv") ||
    q.includes("resume") ||
    q.includes("résumé")
  ) {
    return getContactLinks();
  }

  // Compare two projects
  if (q.includes("compare") || q.includes(" vs ") || q.includes("versus")) {
    const mentioned = publicProjects.filter((p) =>
      q.includes(p.id.replace("-", " ")) || q.includes(p.name.toLowerCase()),
    );
    const [first, second] = mentioned;
    if (first && second) {
      return compareProjects(first.id, second.id);
    }
    return compareProjects("totoafya", "unpreset-pay", "backend & reliability");
  }

  // Personal contribution / ownership questions
  if (
    q.includes("own") ||
    q.includes("personal") ||
    q.includes("contribution") ||
    q.includes("did erick")
  ) {
    if (q.includes("kilimo")) return getProjectContribution("kilimoiq");
    if (q.includes("unpreset") || q.includes("pay")) {
      return getProjectContribution("unpreset-pay");
    }
    return getProjectContribution("totoafya");
  }

  // Walk-through / tour requests
  if (q.includes("walk me through totoafya") || q.includes("tour totoafya")) {
    return buildGuidedTour("totoafya");
  }

  if (q.includes("totoafya") || q.includes("maternal") || q.includes("offline") || q.includes("clinic")) {
    if (q.includes("walk") || q.includes("tour")) {
      return buildGuidedTour("totoafya");
    }
    return getProjectSummary("totoafya");
  }

  if (q.includes("kilimo") || q.includes("agri") || q.includes("farmer")) {
    return getProjectSummary("kilimoiq");
  }

  if (q.includes("payment") || q.includes("stk") || q.includes("webhook") || q.includes("unpreset")) {
    return searchProjects("payment stk webhook");
  }

  if (q.includes("lead") || q.includes("team")) {
    return buildGuidedTour("leadership");
  }

  if (
    q.includes("strongest") ||
    q.includes("engineering") ||
    q.includes("best") ||
    q.includes("architecture") ||
    q.includes("system")
  ) {
    return buildGuidedTour("engineering");
  }

  if (q.includes("evidence") || q.includes("security") || q.includes("decision")) {
    return searchEvidence(q);
  }

  // General project search fallback
  const fallback = searchProjects(q);
  if (fallback.isUnknown) {
    return {
      ...fallback,
      message:
        "I couldn’t find a verified answer for that in the portfolio registry. Try asking about TotoAfya, KilimoIQ, Unpreset Pay, or team leadership.",
      actions: [
        {
          kind: "prompt",
          label: "Show strongest engineering work",
          prompt: "Show me the strongest engineering work",
        },
        { kind: "navigate", label: "Browse all work", href: "/work" },
      ],
    };
  }
  return fallback;
}
