"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { OsUserId } from "@/lib/os/users";
import styles from "./BootloaderScreen.module.css";

type BootTarget =
  | { kind: "os"; user: OsUserId; label: string; detail: string }
  | { kind: "web"; href: string; label: string; detail: string };

const BOOT_ENTRIES: readonly BootTarget[] = [
  {
    kind: "os",
    user: "recruiter",
    label: "PortfolioOS — recruiter@sys-portfolio",
    detail: "UID 1001 · Executive summary, flagship projects & stack",
  },
  {
    kind: "os",
    user: "founder",
    label: "PortfolioOS — founder@sys-portfolio",
    detail: "UID 1002 · System architecture, trade-offs & team delivery",
  },
  {
    kind: "os",
    user: "guest",
    label: "PortfolioOS — guest@sys-portfolio",
    detail: "UID 1000 · Interactive Bash shell & live system sandboxes",
  },
  {
    kind: "web",
    href: "/",
    label: "Standard Web View — Classic Portfolio",
    detail: "Direct browser view without desktop windowing",
  },
];

type Props = {
  onBootUser: (user: OsUserId) => void;
};

export function BootloaderScreen({ onBootUser }: Props) {
  const router = useRouter();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [countdown, setCountdown] = useState<number | null>(5);
  const [bootingEntry, setBootingEntry] = useState<BootTarget | null>(null);

  function triggerBoot(entry: BootTarget) {
    setCountdown(null);
    if (entry.kind === "web") {
      router.push(entry.href);
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      onBootUser(entry.user);
      return;
    }

    setBootingEntry(entry);
    window.setTimeout(() => {
      onBootUser(entry.user);
    }, 550);
  }

  useEffect(() => {
    if (countdown === null || bootingEntry) return;
    if (countdown <= 0) {
      const target = BOOT_ENTRIES[selectedIndex];
      if (target) triggerBoot(target);
      return;
    }
    const timer = window.setTimeout(() => {
      setCountdown((prev) => (prev === null ? null : prev - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [countdown, selectedIndex, bootingEntry]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (bootingEntry) return;
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setCountdown(null);
        setSelectedIndex((prev) =>
          prev === 0 ? BOOT_ENTRIES.length - 1 : prev - 1,
        );
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setCountdown(null);
        setSelectedIndex((prev) =>
          prev === BOOT_ENTRIES.length - 1 ? 0 : prev + 1,
        );
      } else if (e.key === "Enter") {
        e.preventDefault();
        const target = BOOT_ENTRIES[selectedIndex];
        if (target) triggerBoot(target);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, bootingEntry]);

  if (bootingEntry && bootingEntry.kind === "os") {
    return (
      <div className={styles.screen}>
        <div className={styles.bootLog} role="status" aria-live="polite">
          <p className={styles.logLine}>
            [ OK ] Mounted /opt/projects (read-only)
          </p>
          <p className={styles.logLine}>
            [ OK ] Loaded session profile {bootingEntry.user}@sys-portfolio
          </p>
          <p className={styles.logLine}>
            [ OK ] Starting desktop environment...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.screen}>
      <div className={styles.grubBox}>
        <header className={styles.grubHeader}>
          <span>GNU GRUB  version 2.12</span>
          <span>ERICK MWANGI · SYS-PORTFOLIO</span>
        </header>

        <ul className={styles.entryList} role="listbox" aria-label="Boot options">
          {BOOT_ENTRIES.map((entry, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <li key={entry.label}>
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={styles.entryBtn}
                  data-selected={isSelected}
                  onMouseEnter={() => {
                    setSelectedIndex(idx);
                    setCountdown(null);
                  }}
                  onClick={() => triggerBoot(entry)}
                >
                  <span className={styles.marker} aria-hidden="true">
                    {isSelected ? "*" : " "}
                  </span>
                  <span className={styles.entryBody}>
                    <span className={styles.entryLabel}>{entry.label}</span>
                    <span className={styles.entryDetail}>{entry.detail}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <footer className={styles.grubFooter}>
          <p>
            Use ↑ and ↓ keys to select, Enter to boot, or click any entry.
          </p>
          <div className={styles.timerRow}>
            {countdown !== null ? (
              <>
                <span>Auto-booting in {countdown}s</span>
                <button
                  type="button"
                  className={styles.pauseBtn}
                  onClick={() => setCountdown(null)}
                >
                  Pause
                </button>
              </>
            ) : (
              <span>Timer paused — select an entry to boot</span>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
}
