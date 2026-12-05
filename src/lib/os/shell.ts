import { PROJECTS } from "@/content/projects";
import { isValidOsUser, OS_USERS, type OsAppId, type OsUserId } from "./users";

export type ShellAction =
  | { type: "none" }
  | { type: "clear" }
  | { type: "switch_user"; user: OsUserId }
  | { type: "open_app"; app: OsAppId };

export type ShellResult = {
  output: string[];
  nextCwd: string;
  action: ShellAction;
};

const VALID_APPS: readonly OsAppId[] = [
  "dossier",
  "terminal",
  "architecture",
  "sandbox",
  "files",
];

function resolvePath(cwd: string, homeDir: string, target?: string): string {
  if (!target || target === "~") return homeDir;
  if (target.startsWith("~/")) {
    return `${homeDir}/${target.slice(2)}`.replace(/\/+/g, "/");
  }
  if (target.startsWith("/")) {
    return target.replace(/\/+$/, "") || "/";
  }
  if (target === "..") {
    const parts = cwd.split("/").filter(Boolean);
    parts.pop();
    return parts.length === 0 ? "/" : `/${parts.join("/")}`;
  }
  return `${cwd === "/" ? "" : cwd}/${target}`.replace(/\/+/g, "/");
}

function executeSingleCommand(
  rawCmd: string,
  userId: OsUserId,
  cwd: string,
): ShellResult {
  const user = OS_USERS[userId];
  const tokens = rawCmd.trim().split(/\s+/);
  const cmd = tokens[0] ?? "";
  const args = tokens.slice(1);

  if (!cmd) {
    return { output: [], nextCwd: cwd, action: { type: "none" } };
  }

  switch (cmd) {
    case "help":
      return {
        output: [
          "Built-in commands:",
          "  help                Show available commands",
          "  whoami | id         Show current user & UID",
          "  ls [path]           List files in directory",
          "  cd <path>           Change directory (~, .., /opt/projects)",
          "  cat <file>          Print file contents (supports | grep <term>)",
          "  grep <term> <file>  Search lines in a file",
          "  man <project>       Read project manual (totoafya, kilimoiq, unpreset-pay)",
          "  neofetch            System & stack summary",
          "  uptime              Session & portfolio status",
          "  uname -a            Kernel info",
          "  su <user>           Switch persona (recruiter, founder, guest)",
          "  open <app>          Launch app (dossier, architecture, sandbox, files)",
          "  clear               Clear terminal output",
        ],
        nextCwd: cwd,
        action: { type: "none" },
      };

    case "clear":
      return { output: [], nextCwd: cwd, action: { type: "clear" } };

    case "whoami":
      return { output: [user.username], nextCwd: cwd, action: { type: "none" } };

    case "id":
      return {
        output: [`uid=${user.uid}(${user.username}) gid=${user.uid}(${user.username}) groups=${user.uid}(${user.username})`],
        nextCwd: cwd,
        action: { type: "none" },
      };

    case "pwd":
      return { output: [cwd], nextCwd: cwd, action: { type: "none" } };

    case "uname":
      return {
        output: ["Linux sys-portfolio 6.8.0-erick #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux"],
        nextCwd: cwd,
        action: { type: "none" },
      };

    case "uptime":
      return {
        output: [
          `up 2027-ready, 1 user (${user.username}), load average: 0.12, 0.08, 0.05`,
        ],
        nextCwd: cwd,
        action: { type: "none" },
      };

    case "neofetch":
      return {
        output: [
          `${user.hostLabel}`,
          "-------------------------",
          "OS:       PortfolioOS (Obsidian x86_64)",
          `UID:      ${user.uid} (${user.roleTitle})`,
          "Stack:    TypeScript · Next.js · React Native · Node.js",
          "Focus:    Systems · Offline Sync · Payments · Security",
          "Shell:    portfolio-sh 1.0",
        ],
        nextCwd: cwd,
        action: { type: "none" },
      };

    case "cd": {
      const target = resolvePath(cwd, user.homeDir, args[0]);
      const validDirs = ["/", "/home", user.homeDir, "/opt", "/opt/projects"];
      if (validDirs.includes(target)) {
        return { output: [], nextCwd: target, action: { type: "none" } };
      }
      return {
        output: [`cd: ${args[0] ?? ""}: No such directory`],
        nextCwd: cwd,
        action: { type: "none" },
      };
    }

    case "ls": {
      const flagless = args.filter((a) => !a.startsWith("-"));
      const target = resolvePath(cwd, user.homeDir, flagless[0]);
      if (target === "/") {
        return { output: ["home/  opt/"], nextCwd: cwd, action: { type: "none" } };
      }
      if (target === "/home") {
        return {
          output: [`${user.username}/`],
          nextCwd: cwd,
          action: { type: "none" },
        };
      }
      if (target === "/opt") {
        return { output: ["projects/"], nextCwd: cwd, action: { type: "none" } };
      }
      const matching = user.files.filter((f) => {
        const dir = f.path.slice(0, f.path.lastIndexOf("/")) || "/";
        return dir === target;
      });
      if (matching.length === 0) {
        return {
          output: [`ls: cannot access '${flagless[0] ?? target}': No such file or directory`],
          nextCwd: cwd,
          action: { type: "none" },
        };
      }
      const longMode = args.some((a) => a.includes("l"));
      const lines = longMode
        ? matching.map((f) => `${f.permissions} ${f.owner} ${f.name}`)
        : [matching.map((f) => f.name).join("  ")];
      return { output: lines, nextCwd: cwd, action: { type: "none" } };
    }

    case "cat": {
      if (!args[0]) {
        return { output: ["cat: missing file operand"], nextCwd: cwd, action: { type: "none" } };
      }
      const target = resolvePath(cwd, user.homeDir, args[0]);
      const file = user.files.find((f) => f.path === target);
      if (!file) {
        return {
          output: [`cat: ${args[0]}: No such file`],
          nextCwd: cwd,
          action: { type: "none" },
        };
      }
      return {
        output: file.content.split("\n"),
        nextCwd: cwd,
        action: { type: "none" },
      };
    }

    case "grep": {
      const [term, fileArg] = args;
      if (!term || !fileArg) {
        return {
          output: ["usage: grep <term> <file>"],
          nextCwd: cwd,
          action: { type: "none" },
        };
      }
      const target = resolvePath(cwd, user.homeDir, fileArg);
      const file = user.files.find((f) => f.path === target);
      if (!file) {
        return {
          output: [`grep: ${fileArg}: No such file`],
          nextCwd: cwd,
          action: { type: "none" },
        };
      }
      const needle = term.replace(/^["']|["']$/g, "").toLowerCase();
      const hits = file.content
        .split("\n")
        .filter((line) => line.toLowerCase().includes(needle));
      return { output: hits, nextCwd: cwd, action: { type: "none" } };
    }

    case "man": {
      const proj = PROJECTS.find((p) => p.id === args[0]);
      if (!proj) {
        return {
          output: [
            `No manual entry for ${args[0] ?? "(empty)"}.`,
            `Available manuals: ${PROJECTS.map((p) => p.id).join(", ")}`,
          ],
          nextCwd: cwd,
          action: { type: "none" },
        };
      }
      return {
        output: [
          `NAME: ${proj.name} — ${proj.oneLineProblem}`,
          `ROLE: ${proj.role}`,
          `STATUS: ${proj.status}`,
          `SUMMARY: ${proj.summary}`,
        ],
        nextCwd: cwd,
        action: { type: "none" },
      };
    }

    case "su": {
      const targetUser = args[0];
      if (!isValidOsUser(targetUser)) {
        return {
          output: ["su: available users are 'recruiter', 'founder', 'guest'"],
          nextCwd: cwd,
          action: { type: "none" },
        };
      }
      return {
        output: [`Switching session to ${targetUser}@sys-portfolio...`],
        nextCwd: OS_USERS[targetUser].homeDir,
        action: { type: "switch_user", user: targetUser },
      };
    }

    case "open": {
      const app = args[0] as OsAppId | undefined;
      if (!app || !VALID_APPS.includes(app)) {
        return {
          output: [`open: available apps: ${VALID_APPS.join(", ")}`],
          nextCwd: cwd,
          action: { type: "none" },
        };
      }
      return {
        output: [`Launching ${app}...`],
        nextCwd: cwd,
        action: { type: "open_app", app },
      };
    }

    case "sudo":
      if (args.join(" ").includes("rm -rf /")) {
        return {
          output: [
            "[kernel] Operation blocked: read-only portfolio filesystem.",
            "[kernel] Nice try — evidence remains intact.",
          ],
          nextCwd: cwd,
          action: { type: "none" },
        };
      }
      return {
        output: [`${user.username} is not in the sudoers file. This incident is not logged.`],
        nextCwd: cwd,
        action: { type: "none" },
      };

    default:
      return {
        output: [`${cmd}: command not found. Type 'help' for commands.`],
        nextCwd: cwd,
        action: { type: "none" },
      };
  }
}

/**
 * Evaluates a shell command line, including single-stage `| grep <term>` pipes.
 */
export function evaluateShellCommand(
  input: string,
  userId: OsUserId,
  cwd: string,
): ShellResult {
  const parts = input.split("|").map((s) => s.trim());
  const first = executeSingleCommand(parts[0] ?? "", userId, cwd);

  if (parts.length === 1 || first.action.type !== "none") {
    return first;
  }

  let lines = first.output;
  for (let i = 1; i < parts.length; i++) {
    const pipeTokens = (parts[i] ?? "").split(/\s+/);
    if (pipeTokens[0] === "grep" && pipeTokens[1]) {
      const needle = pipeTokens[1].replace(/^["']|["']$/g, "").toLowerCase();
      lines = lines.filter((line) => line.toLowerCase().includes(needle));
    } else {
      return {
        output: [`pipe: unsupported filter '${pipeTokens[0] ?? ""}' (supported: grep <term>)`],
        nextCwd: first.nextCwd,
        action: { type: "none" },
      };
    }
  }

  return {
    output: lines,
    nextCwd: first.nextCwd,
    action: { type: "none" },
  };
}
