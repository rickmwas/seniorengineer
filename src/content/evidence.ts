import type { EvidenceItem } from "@/lib/briefing/types";

export const EVIDENCE_ITEMS: readonly EvidenceItem[] = [
  {
    id: "ev-totoafya-arch",
    title: "TotoAfya: Multi-surface & offline sync boundaries",
    summary:
      "Separates mother-facing, clinic-facing, and queued mutation sync layers.",
    kind: "diagram",
    status: "in-progress",
    projectId: "totoafya",
    lenses: ["overview", "engineering", "reliability"],
    lensAngles: {
      engineering:
        "Client, service, and sync queue boundaries built for intermittent connectivity.",
      reliability:
        "Models offline writes as explicit queued mutations so updates are not silently lost.",
      overview:
        "Shows how mother and clinic apps connect through an offline sync queue.",
    },
    href: "/work/totoafya#inspect",
    visibility: "sanitised",
  },
  {
    id: "ev-totoafya-security",
    title: "TotoAfya: Security investigation & operational boundary",
    summary:
      "Distinguishes code-level fixes from hosted database recovery.",
    kind: "decision",
    status: "in-progress",
    projectId: "totoafya",
    lenses: ["overview", "engineering", "reliability", "leadership"],
    lensAngles: {
      reliability:
        "Separates verified code fixes from ongoing hosted database recovery.",
      leadership:
        "Keeps operational limits explicit instead of overclaiming readiness.",
      engineering:
        "Isolates sensitive health data boundaries across client and backend.",
    },
    href: "/work/totoafya#verification",
    visibility: "sanitised",
  },
  {
    id: "ev-totoafya-walkthrough",
    title: "TotoAfya: Mother & clinic workflow structure",
    summary:
      "Role-specific workflows separating home tracking from facility care.",
    kind: "document",
    status: "in-progress",
    projectId: "totoafya",
    lenses: ["overview", "product", "design", "communication"],
    lensAngles: {
      design:
        "Information architecture tailored to two distinct user contexts.",
      product:
        "Translates maternal health continuity into focused mobile and clinic flows.",
      communication:
        "Clear breakdown of problem, constraints, and trade-offs.",
    },
    href: "/work/totoafya#understand",
    visibility: "sanitised",
  },
  {
    id: "ev-kilimoiq-problem",
    title: "KilimoIQ: Smallholder post-harvest workflows",
    summary:
      "Field-constrained farmer intake and buyer matching workflows.",
    kind: "document",
    status: "historical",
    projectId: "kilimoiq",
    lenses: ["overview", "product", "leadership", "communication"],
    href: "/work/kilimoiq",
    visibility: "public",
  },
  {
    id: "ev-unpreset-state",
    title: "Unpreset Pay: Payment state & webhook idempotency",
    summary:
      "Payment lifecycle modelling, STK push callbacks, and tenant key isolation.",
    kind: "decision",
    status: "in-progress",
    projectId: "unpreset-pay",
    lenses: ["overview", "engineering", "reliability", "leadership"],
    href: "/work/unpreset-pay",
    visibility: "public",
  },
];
