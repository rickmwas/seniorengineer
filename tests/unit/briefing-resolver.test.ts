import { describe, expect, it } from "vitest";
import { EVIDENCE_ITEMS } from "@/content/evidence";
import { LENSES } from "@/content/lenses";
import { PROJECTS } from "@/content/projects";
import { resolveBriefing, validateLensId } from "@/lib/briefing/resolver";
import type { EvidenceItem, LensId, Project } from "@/lib/briefing/types";

describe("briefing resolver", () => {
  const allLenses: LensId[] = [
    "overview",
    "engineering",
    "leadership",
    "product",
    "design",
    "reliability",
    "communication",
  ];

  it("resolves every valid lens to a non-empty sequence when matching evidence exists", () => {
    for (const lens of allLenses) {
      const result = resolveBriefing({
        requestedLens: lens,
        lenses: LENSES,
        projects: PROJECTS,
        evidence: EVIDENCE_ITEMS,
      });

      expect(result.activeLens).toBe(lens);
      expect(result.fellBackToOverview).toBe(false);
      expect(result.items.length).toBeGreaterThan(0);
      expect(result.featuredProjects.length).toBeGreaterThan(0);
    }
  });

  it("falls back safely to overview for invalid lens values", () => {
    const invalidInputs = ["hacker", "unknown-lens", "123", "<script>"];
    for (const bad of invalidInputs) {
      const validation = validateLensId(bad);
      expect(validation.lensId).toBe("overview");
      expect(validation.fellBackToOverview).toBe(true);

      const resolved = resolveBriefing({
        requestedLens: bad,
        lenses: LENSES,
        projects: PROJECTS,
        evidence: EVIDENCE_ITEMS,
      });
      expect(resolved.activeLens).toBe("overview");
      expect(resolved.fellBackToOverview).toBe(true);
    }
  });

  it("defaults absent lens to overview without marking fallback", () => {
    for (const absent of [undefined, null, ""]) {
      const resolved = resolveBriefing({
        requestedLens: absent,
        lenses: LENSES,
        projects: PROJECTS,
        evidence: EVIDENCE_ITEMS,
      });
      expect(resolved.activeLens).toBe("overview");
      expect(resolved.fellBackToOverview).toBe(false);
    }
  });

  it("never exposes private evidence or private projects", () => {
    const privateProject: Project = {
      id: "secret-proj",
      name: "Internal Secret Project",
      oneLineProblem: "Should never render",
      summary: "Private",
      role: "Lead",
      status: "private",
      visibility: "private",
      personalContribution: ["Private"],
      problem: "Private",
      constraints: [],
      approach: [],
      decisions: [],
      evidenceIds: ["ev-secret-1", "ev-linked-to-secret"],
      outcomes: [],
      limitations: [],
      publicLinks: [],
      lenses: ["overview", "engineering"],
    };

    const privateEvidence: EvidenceItem[] = [
      {
        id: "ev-secret-1",
        title: "Private DB Credentials",
        summary: "Must not leak",
        kind: "document",
        status: "private",
        lenses: ["overview", "engineering"],
        visibility: "private",
      },
      {
        id: "ev-linked-to-secret",
        title: "Publicly tagged item belonging to private project",
        summary: "Must also be excluded because parent project is private",
        kind: "diagram",
        status: "verified",
        projectId: "secret-proj",
        lenses: ["overview", "engineering"],
        visibility: "public",
      },
    ];

    const resolved = resolveBriefing({
      requestedLens: "engineering",
      lenses: LENSES,
      projects: [...PROJECTS, privateProject],
      evidence: [...EVIDENCE_ITEMS, ...privateEvidence],
    });

    expect(resolved.featuredProjects.some((p) => p.id === "secret-proj")).toBe(false);
    expect(resolved.items.some((i) => i.evidence.id === "ev-secret-1")).toBe(false);
    expect(resolved.items.some((i) => i.evidence.id === "ev-linked-to-secret")).toBe(false);
  });

  it("keeps personalContribution and teamContribution as separate fields", () => {
    const totoafya = PROJECTS.find((p) => p.id === "totoafya");
    expect(totoafya).toBeDefined();
    expect(Array.isArray(totoafya?.personalContribution)).toBe(true);
    expect(Array.isArray(totoafya?.teamContribution)).toBe(true);
    expect(totoafya?.personalContribution).not.toEqual(totoafya?.teamContribution);
  });

  it("handles projects with missing optional fields without throwing", () => {
    const minimalProject: Project = {
      id: "minimal",
      name: "Minimal Sample",
      oneLineProblem: "Minimal problem",
      summary: "Minimal summary",
      role: "Builder",
      status: "planned",
      visibility: "public",
      personalContribution: ["Built minimal prototype"],
      problem: "Problem",
      constraints: [],
      approach: [],
      decisions: [],
      evidenceIds: [],
      outcomes: [],
      limitations: [],
      publicLinks: [],
      lenses: ["overview"],
    };

    const resolved = resolveBriefing({
      requestedLens: "overview",
      lenses: LENSES,
      projects: [minimalProject],
      evidence: [],
    });

    expect(resolved.featuredProjects).toHaveLength(1);
    expect(resolved.featuredProjects[0]?.team).toBeUndefined();
    expect(resolved.featuredProjects[0]?.period).toBeUndefined();
    expect(resolved.items).toHaveLength(0);
  });

  it("is deterministic across repeated invocations", () => {
    const first = resolveBriefing({
      requestedLens: "reliability",
      lenses: LENSES,
      projects: PROJECTS,
      evidence: EVIDENCE_ITEMS,
    });
    const second = resolveBriefing({
      requestedLens: "reliability",
      lenses: LENSES,
      projects: PROJECTS,
      evidence: EVIDENCE_ITEMS,
    });

    expect(first).toEqual(second);
  });
});
