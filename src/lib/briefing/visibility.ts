import type { EvidenceItem, Project } from "./types";

/**
 * Private items and private projects must never appear in public output.
 */
export function isPubliclyRenderableEvidence(item: EvidenceItem): boolean {
  return item.visibility !== "private" && item.status !== "private";
}

export function isPubliclyRenderableProject(project: Project): boolean {
  return project.visibility !== "private" && project.status !== "private";
}

export function filterPublicEvidence(items: readonly EvidenceItem[]): EvidenceItem[] {
  return items.filter(isPubliclyRenderableEvidence);
}

export function filterPublicProjects(projects: readonly Project[]): Project[] {
  return projects.filter(isPubliclyRenderableProject);
}
