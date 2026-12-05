import type { Project } from "@/lib/briefing/types";

export const PROJECTS: readonly Project[] = [
  {
    id: "totoafya",
    name: "TotoAfya",
    oneLineProblem:
      "Maternal and child health workflows across mother-facing and clinic surfaces designed for intermittent connectivity.",
    summary:
      "A Kenyan maternal and child health product covering pregnancy through early childhood, built around separate mother-facing and nurse/facility workflows with offline-first data syncing.",
    role: "Architecture, product engineering & security investigation",
    status: "in-progress",
    visibility: "sanitised",
    personalContribution: [
      "Separated mother-facing and nurse/facility-facing application surfaces.",
      "Designed the offline mutation queue and retry boundaries for low-connectivity clinics.",
      "Scoped the security investigation and remediation plan separately from hosted database recovery.",
    ],
    teamContribution: [
      "Product and clinical workflow input from collaborators.",
    ],
    problem:
      "Maternal and child health continuity spans home tracking and clinic visits. Tools built only for always-online desktops break in low-connectivity clinics, while naive local storage risks silent overwrites and data leaks.",
    constraints: [
      "Health-adjacent data requires strict privacy boundaries and zero exposure of patient or facility records.",
      "Intermittent connectivity demands explicit queued writes and conflict-aware syncing.",
      "Hosted database migration and production hardening remain in progress.",
    ],
    approach: [
      "Split mother and nurse workflows into focused surfaces so each handles only the data it needs.",
      "Modelled offline writes as an explicit mutation queue with visible local vs. synced states.",
      "Kept code-level fixes and local verification separate from hosted database recovery.",
    ],
    decisions: [
      {
        id: "totoafya-dr-01",
        title: "Separate code-level fixes from hosted database recovery",
        context:
          "Code fixes and local checks can move faster than hosted database migration and verification.",
        constraints: [
          "Operational status must reflect what is actually verified.",
          "Sensitive infrastructure details must stay private.",
        ],
        alternatives: [
          "Treat passing local tests as proof that the hosted deployment is hardened.",
          "Wait until every hosted step finishes before documenting the architecture.",
        ],
        decision:
          "Document the system boundaries now while keeping hosted database recovery marked in progress.",
        tradeoffs: [
          "Avoids overclaiming production readiness until hosted checks are verified.",
        ],
        resultOrStatus: "Hosted recovery in progress.",
      },
      {
        id: "totoafya-dr-02",
        title: "Explicit queued mutations over silent background caching",
        context:
          "Clinic and mother updates can happen offline, creating a risk of lost writes or silent conflicts.",
        constraints: [
          "Users need to see whether an entry is saved locally or synced.",
          "Health records cannot be silently dropped.",
        ],
        alternatives: [
          "Fail requests immediately when offline.",
          "Cache writes invisibly without surfacing sync status.",
        ],
        decision:
          "Queue offline writes explicitly on the client and surface queued vs. synced states.",
        tradeoffs: [
          "Requires idempotent server endpoints and explicit client queue state.",
        ],
        resultOrStatus: "Prototype architecture documented.",
      },
    ],
    evidenceIds: [
      "ev-totoafya-arch",
      "ev-totoafya-security",
      "ev-totoafya-walkthrough",
    ],
    outcomes: [
      "Multi-surface architecture and offline sync model documented.",
    ],
    limitations: [
      "Hosted database migration and production security hardening are still in progress.",
    ],
    publicLinks: [],
    lenses: ["overview", "engineering", "product", "design", "reliability", "communication"],
  },
  {
    id: "kilimoiq",
    name: "KilimoIQ",
    oneLineProblem:
      "Post-harvest and value-add workflows for smallholder farmers working under field constraints.",
    summary:
      "An agriculture product built to reduce post-harvest friction and connect smallholder farmers with buyers under low-bandwidth field conditions.",
    role: "Product framing & engineering",
    status: "historical",
    visibility: "public",
    personalContribution: [
      "Problem framing and product scoping for smallholder field workflows.",
    ],
    teamContribution: [
      "Team and hackathon delivery.",
    ],
    problem:
      "Smallholder farmers lose value after harvest due to fragmented buyer coordination and tools that assume reliable connectivity.",
    constraints: [
      "Low-bandwidth field conditions and short delivery timelines.",
    ],
    approach: [
      "Focused on straightforward farmer intake and buyer matching workflows.",
    ],
    decisions: [],
    evidenceIds: ["ev-kilimoiq-problem"],
    outcomes: [
      "Delivered working hackathon prototype for smallholder post-harvest workflows.",
    ],
    limitations: [
      "Archived prototype; not maintained as a live production service.",
    ],
    publicLinks: [],
    lenses: ["overview", "product", "leadership", "communication"],
  },
  {
    id: "unpreset-pay",
    name: "Unpreset Pay",
    oneLineProblem:
      "Payment lifecycle modelling, STK push integration, webhook authenticity and idempotency.",
    summary:
      "A payments system exploring explicit state transitions, STK push callbacks, idempotent webhook processing, and tenant key isolation.",
    role: "Backend & payment state engineering",
    status: "in-progress",
    visibility: "public",
    personalContribution: [
      "Modelled payment lifecycle states, idempotent webhook handling, and tenant/app key isolation.",
    ],
    problem:
      "Payment integrations break when retried webhooks, timeouts, and multi-tenant keys are handled without strict state machines.",
    constraints: [
      "Webhook handlers must be idempotent under duplicate provider callbacks.",
      "Tenant and application keys must remain strictly isolated.",
    ],
    approach: [
      "Defined explicit state transitions for checkout, pending STK push, confirmed, and failed payments.",
    ],
    decisions: [],
    evidenceIds: ["ev-unpreset-state"],
    outcomes: [
      "Core payment state model and webhook verification boundaries designed.",
    ],
    limitations: [
      "In development; not presented as a live production payment processor.",
    ],
    publicLinks: [],
    lenses: ["overview", "engineering", "reliability", "leadership"],
  },
];
