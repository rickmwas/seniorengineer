import { describe, expect, it } from "vitest";
import {
  buildGuidedTour,
  compareProjects,
  getContactLinks,
  getProjectContribution,
  getProjectSummary,
  isAllowlistedRoute,
  queryGuide,
  searchEvidence,
  searchProjects,
} from "@/lib/guide/adapter";
import { ALLOWLISTED_ROUTES } from "@/lib/guide/types";

describe("guide adapter", () => {
  it("handles all four starter prompts with allowlisted routes", () => {
    const prompts = [
      "Show me the strongest engineering work",
      "How have I led teams?",
      "Walk me through TotoAfya",
      "Find a project involving payments",
    ];

    for (const prompt of prompts) {
      const res = queryGuide(prompt);
      expect(res.message.length).toBeGreaterThan(10);
      expect(res.isUnknown).not.toBe(true);
      for (const source of res.sources) {
        expect(isAllowlistedRoute(source.href)).toBe(true);
      }
      for (const action of res.actions) {
        if (action.kind === "navigate") {
          expect(isAllowlistedRoute(action.href)).toBe(true);
        }
      }
    }
  });

  it("refuses to guess on unverified or out-of-registry items", () => {
    const timey = queryGuide("Tell me about Timey");
    expect(timey.isUnknown).toBe(true);
    expect(timey.message.toLowerCase()).toContain("not yet verified");

    const award = queryGuide("Show me the WRRIC 2026 award certificate");
    expect(award.isUnknown).toBe(true);

    const random = queryGuide("What is the weather on Mars?");
    expect(random.isUnknown).toBe(true);
  });

  it("supports compare_projects, get_project_contribution, search_evidence, and get_contact_links", () => {
    const cmp = compareProjects("totoafya", "unpreset-pay", "reliability");
    expect(cmp.message).toContain("TotoAfya");
    expect(cmp.message).toContain("Unpreset Pay");

    const contrib = getProjectContribution("totoafya");
    expect(contrib.message).toContain("mother-facing");

    const ev = searchEvidence("offline");
    expect(ev.sources.length).toBeGreaterThan(0);

    const contact = getContactLinks();
    expect(contact.actions[0]).toEqual({
      kind: "navigate",
      label: "Open About & Contact",
      href: "/about",
    });
  });

  it("builds 2-4 stop guided tours with valid allowlisted routes", () => {
    const tourRes = buildGuidedTour("totoafya");
    expect(tourRes.tour?.stops.length).toBeGreaterThanOrEqual(2);
    expect(tourRes.tour?.stops.length).toBeLessThanOrEqual(4);
    for (const stop of tourRes.tour?.stops ?? []) {
      expect(ALLOWLISTED_ROUTES).toContain(stop.href);
    }
  });

  it("returns unknown for missing project summaries", () => {
    const missing = getProjectSummary("non-existent-project");
    expect(missing.isUnknown).toBe(true);
    const searchMiss = searchProjects("quantum blockchain");
    expect(searchMiss.isUnknown).toBe(true);
  });
});
