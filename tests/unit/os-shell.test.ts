import { describe, expect, it } from "vitest";
import { evaluateShellCommand } from "@/lib/os/shell";

describe("OS shell evaluator", () => {
  it("supports cat with grep pipe", () => {
    const res = evaluateShellCommand(
      'cat executive_summary.txt | grep "TotoAfya"',
      "recruiter",
      "/home/recruiter",
    );
    expect(res.output).toHaveLength(1);
    expect(res.output[0]).toContain("TotoAfya");
  });

  it("isolates home directories per persona", () => {
    const recruiterLs = evaluateShellCommand("ls", "recruiter", "/home/recruiter");
    expect(recruiterLs.output[0]).toContain("executive_summary.txt");
    expect(recruiterLs.output[0]).not.toContain("manifesto.md");

    const founderCat = evaluateShellCommand("cat manifesto.md", "founder", "/home/founder");
    expect(founderCat.output[0]).toBe("# Engineering Principles");
  });

  it("handles su <user> session switching", () => {
    const res = evaluateShellCommand("su guest", "recruiter", "/home/recruiter");
    expect(res.action).toEqual({ type: "switch_user", user: "guest" });
    expect(res.nextCwd).toBe("/home/guest");
  });

  it("blocks sudo rm -rf / safely", () => {
    const res = evaluateShellCommand("sudo rm -rf /", "guest", "/home/guest");
    expect(res.output.join(" ")).toContain("Operation blocked");
  });
});
