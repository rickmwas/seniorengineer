import { PROFILE } from "@/content/profile";
import { PROJECTS } from "@/content/projects";
import type { LensId } from "@/lib/briefing/types";

export type OsUserId = "recruiter" | "founder" | "guest";

export type OsAppId = "dossier" | "terminal" | "architecture" | "sandbox" | "files";

export type VirtualFile = {
  path: string;
  name: string;
  permissions: string;
  owner: string;
  content: string;
};

export type OsUserProfile = {
  id: OsUserId;
  uid: number;
  username: string;
  hostLabel: string;
  roleTitle: string;
  goal: string;
  lens: LensId;
  homeDir: string;
  autoLaunchApps: OsAppId[];
  motd: string[];
  files: VirtualFile[];
};

const SHARED_PROJECT_FILES: VirtualFile[] = PROJECTS.map((p) => ({
  path: `/opt/projects/${p.id}.md`,
  name: `${p.id}.md`,
  permissions: "-r--r--r--",
  owner: "erick",
  content: [
    `# ${p.name}`,
    `Role: ${p.role}`,
    `Status: ${p.status}`,
    ``,
    `Problem:`,
    p.problem,
    ``,
    `Personal Contribution:`,
    ...p.personalContribution.map((c) => `- ${c}`),
    ``,
    `Constraints:`,
    ...p.constraints.map((c) => `- ${c}`),
  ].join("\n"),
}));

export const OS_USERS: Record<OsUserId, OsUserProfile> = {
  recruiter: {
    id: "recruiter",
    uid: 1001,
    username: "recruiter",
    hostLabel: "recruiter@sys-portfolio",
    roleTitle: "Recruiter / Attachment Coordinator",
    goal: "Fast evaluation, profile summary & flagship projects",
    lens: "overview",
    homeDir: "/home/recruiter",
    autoLaunchApps: ["dossier", "terminal"],
    motd: [
      `${PROFILE.name} — ${PROFILE.roleLabel}`,
      `Stack: TypeScript · Next.js · React Native · Node.js · PostgreSQL`,
      `Target: 2027 Software Engineering Attachment & Technical Leadership`,
      `Tip: Try 'cat executive_summary.txt' or 'man totoafya'`,
    ],
    files: [
      {
        path: "/home/recruiter/executive_summary.txt",
        name: "executive_summary.txt",
        permissions: "-rw-r--r--",
        owner: "recruiter",
        content: [
          `${PROFILE.name} — Software Engineer & Technical Lead`,
          `${PROFILE.supportingStatement}`,
          ``,
          `Flagship Projects:`,
          `1. TotoAfya — Maternal & child health offline-first sync + security review`,
          `2. KilimoIQ — Post-harvest smallholder agriculture workflows`,
          `3. Unpreset Pay — STK push payment state machine & webhook idempotency`,
          `4. Timey — 4-person team React Native + web admin timetable system`,
        ].join("\n"),
      },
      {
        path: "/home/recruiter/skills_matrix.csv",
        name: "skills_matrix.csv",
        permissions: "-rw-r--r--",
        owner: "recruiter",
        content: [
          `domain,focus,evidence`,
          `Backend & APIs,TypeScript / Node.js / State Machines,Unpreset Pay & TotoAfya`,
          `Frontend & Mobile,Next.js / React Native,Portfolio & Timey`,
          `Reliability,Offline Queues / Idempotency / Security,TotoAfya & Unpreset Pay`,
          `Leadership,Ownership / Handoffs / Scoping,TotoAfya / Timey / TerraSept`,
        ].join("\n"),
      },
      ...SHARED_PROJECT_FILES,
    ],
  },
  founder: {
    id: "founder",
    uid: 1002,
    username: "founder",
    hostLabel: "founder@sys-portfolio",
    roleTitle: "Founder / CTO / Engineering Lead",
    goal: "System architecture, trade-offs & team delivery",
    lens: "leadership",
    homeDir: "/home/founder",
    autoLaunchApps: ["architecture", "dossier"],
    motd: [
      `Session: founder@sys-portfolio (UID 1002)`,
      `Focus: System boundaries, decision records & team handoffs`,
      `Tip: Try 'cat ~/manifesto.md' or 'open sandbox'`,
    ],
    files: [
      {
        path: "/home/founder/manifesto.md",
        name: "manifesto.md",
        permissions: "-rw-r--r--",
        owner: "founder",
        content: [
          `# Engineering Principles`,
          `1. Separate code-level verification from hosted infrastructure state.`,
          `2. Make offline mutations explicit rather than hiding sync failures.`,
          `3. Enforce idempotency and strict tenant boundaries at payment edges.`,
          `4. Keep personal ownership distinct from team delivery.`,
        ].join("\n"),
      },
      {
        path: "/home/founder/totoafya_limits.log",
        name: "totoafya_limits.log",
        permissions: "-r--------",
        owner: "founder",
        content: [
          `[STATUS] Code-level fixes & local checks: verified in repo`,
          `[STATUS] Hosted DB migration & production hardening: IN PROGRESS`,
          `[POLICY] Zero PHI, credentials, or facility IDs in public artifacts`,
        ].join("\n"),
      },
      ...SHARED_PROJECT_FILES,
    ],
  },
  guest: {
    id: "guest",
    uid: 1000,
    username: "guest",
    hostLabel: "guest@sys-portfolio",
    roleTitle: "Engineer / Explorer",
    goal: "Interactive Bash shell & live system sandboxes",
    lens: "engineering",
    homeDir: "/home/guest",
    autoLaunchApps: ["terminal", "sandbox"],
    motd: [
      `Welcome to sys-portfolio (Linux 6.x x86_64)`,
      `Available commands: help, ls, cat, grep, neofetch, uptime, man <project>, su <user>, open <app>`,
      `Try 'ls /opt/projects' or 'open sandbox' to test the TotoAfya sync queue.`,
    ],
    files: [
      {
        path: "/home/guest/README.md",
        name: "README.md",
        permissions: "-rw-r--r--",
        owner: "guest",
        content: [
          `# Interactive Workspace`,
          `Run 'su recruiter' or 'su founder' to switch user sessions live.`,
          `Run 'man totoafya' or 'man unpreset-pay' for project manuals.`,
          `Run 'open sandbox' to test offline mutation queues & webhook idempotency.`,
        ].join("\n"),
      },
      ...SHARED_PROJECT_FILES,
    ],
  },
};

export function isValidOsUser(value: string | null | undefined): value is OsUserId {
  return value === "recruiter" || value === "founder" || value === "guest";
}
