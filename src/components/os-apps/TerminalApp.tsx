"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { evaluateShellCommand } from "@/lib/os/shell";
import { OS_USERS, type OsAppId, type OsUserId } from "@/lib/os/users";
import styles from "./TerminalApp.module.css";

type Props = {
  userId: OsUserId;
  onSwitchUser: (user: OsUserId) => void;
  onOpenApp: (app: OsAppId) => void;
};

type LogEntry = {
  prompt?: string;
  lines: string[];
};

export function TerminalApp({ userId, onSwitchUser, onOpenApp }: Props) {
  const user = OS_USERS[userId];
  const [cwd, setCwd] = useState(user.homeDir);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<LogEntry[]>([{ lines: user.motd }]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCwd(OS_USERS[userId].homeDir);
    setHistory([{ lines: OS_USERS[userId].motd }]);
  }, [userId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "auto" });
  }, [history]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = input.trim();
    const promptStr = `${user.username}@sys-portfolio:${cwd}$ ${trimmed}`;
    const result = evaluateShellCommand(trimmed, userId, cwd);

    if (result.action.type === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    setHistory((prev) => [...prev, { prompt: promptStr, lines: result.output }]);
    setCwd(result.nextCwd);
    setInput("");

    if (result.action.type === "switch_user") {
      onSwitchUser(result.action.user);
    } else if (result.action.type === "open_app") {
      onOpenApp(result.action.app);
    }
  }

  return (
    <div className={styles.terminal}>
      <div className={styles.output} aria-live="polite">
        {history.map((entry, idx) => (
          <div key={idx} className={styles.block}>
            {entry.prompt && <div className={styles.promptLine}>{entry.prompt}</div>}
            {entry.lines.map((line, lineIdx) => (
              <div key={lineIdx} className={styles.line}>
                {line || "\u00A0"}
              </div>
            ))}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSubmit} className={styles.inputRow}>
        <label htmlFor="os-terminal-input" className={styles.promptLabel}>
          {user.username}@sys:{cwd === user.homeDir ? "~" : cwd}$
        </label>
        <input
          id="os-terminal-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="type 'help', 'ls', 'cat ...', or 'su founder'"
          autoComplete="off"
          spellCheck={false}
          className={styles.input}
        />
      </form>
    </div>
  );
}
