import type {
  BriefingSequence,
  EvidenceItem,
  LensDefinition,
  LensId,
  Project,
  ResolvedBriefingItem,
} from "./types";
import { filterPublicEvidence, filterPublicProjects } from "./visibility";

const VALID_LENS_IDS: readonly LensId[] = [
  "overview",
  "engineering",
  "leadership",
  "product",
  "design",
  "reliability",
  "communication",
];

export function validateLensId(raw: string | null | undefined): {
  lensId: LensId;
  fellBackToOverview: boolean;
} {
  if (!raw) {
    return { lensId: "overview", fellBackToOverview: false };
  }

  const normalized = raw.trim().toLowerCase() as LensId;
  if (VALID_LENS_IDS.includes(normalized)) {
    return { lensId: normalized, fellBackToOverview: false };
  }

  return { lensId: "overview", fellBackToOverview: true };
}

export type BriefingInput = {
  requestedLens: string | null | undefined;
  lenses: readonly LensDefinition[];
  projects: readonly Project[];
  evidence: readonly EvidenceItem[];
};

/**
 * Pure, deterministic briefing resolver.
 * Composes an ordered sequence of public/sanitised evidence and projects
 * for a validated lens without mutating inputs or inventing claims.
 */
export function resolveBriefing(input: BriefingInput): BriefingSequence {
  const { lensId, fellBackToOverview } = validateLensId(input.requestedLens);
  const lensDefinition =
    input.lenses.find((l) => l.id === lensId) ??
    input.lenses.find((l) => l.id === "overview") ??
    input.lenses[0];

  if (!lensDefinition) {
    throw new Error("Lens registry must contain at least an overview lens.");
  }

  const publicProjects = filterPublicProjects(input.projects);
  const publicEvidence = filterPublicEvidence(input.evidence);
  const projectById = new Map(publicProjects.map((p) => [p.id, p]));

  const matchingEvidence = publicEvidence.filter((item) => {
    if (item.projectId && !projectById.has(item.projectId)) {
      return false;
    }
    if (lensId === "overview") {
      return true;
    }
    return item.lenses.includes(lensId);
  });

  const priorityOrder = new Map(
    lensDefinition.priorityKinds.map((kind, idx) => [kind, idx]),
  );

  const sortedEvidence = [...matchingEvidence].sort((a, b) => {
    const aDirect = a.lenses.includes(lensId) ? 0 : 1;
    const bDirect = b.lenses.includes(lensId) ? 0 : 1;
    if (aDirect !== bDirect) return aDirect - bDirect;

    const aPrio = priorityOrder.get(a.kind) ?? 99;
    const bPrio = priorityOrder.get(b.kind) ?? 99;
    if (aPrio !== bPrio) return aPrio - bPrio;

    return a.id.localeCompare(b.id);
  });

  const items: ResolvedBriefingItem[] = sortedEvidence.map((evidence, idx) => {
    const project = evidence.projectId
      ? projectById.get(evidence.projectId)
      : undefined;
    const framingAngle =
      evidence.lensAngles?.[lensId] ?? evidence.summary;

    return {
      evidence,
      project,
      framingAngle,
      emphasis: idx < 3 ? "primary" : "supporting",
    };
  });

  const featuredProjects = [...publicProjects].sort((a, b) => {
    const aMatch = lensId === "overview" || a.lenses.includes(lensId) ? 0 : 1;
    const bMatch = lensId === "overview" || b.lenses.includes(lensId) ? 0 : 1;
    if (aMatch !== bMatch) return aMatch - bMatch;
    return a.id.localeCompare(b.id);
  });

  return {
    requestedLens: input.requestedLens,
    activeLens: lensId,
    fellBackToOverview,
    lensDefinition,
    featuredProjects,
    items,
    recommendedRoutes: lensDefinition.recommendedRoutes,
  };
}
