import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Concise engineering notes on offline mutation queues, operational honesty, and deterministic UI routing.",
};

const NOTES = [
  {
    id: "offline-mutation-queues",
    category: "ARCHITECTURE",
    title: "Explicit queued mutations over silent background caching",
    summary:
      "Why intermittent-connectivity workflows need visible queued vs. synced states and idempotent server boundaries rather than opaque client caching.",
    href: "/work/totoafya#inspect",
  },
  {
    id: "honest-operational-status",
    category: "RELIABILITY",
    title: "Separating code-level fixes from hosted database state",
    summary:
      "Local checks and code remediation can advance independently of hosted database recovery; operational reporting should keep those states distinct.",
    href: "/engineering",
  },
  {
    id: "deterministic-lenses",
    category: "SYSTEMS",
    title: "Deterministic context lenses without an LLM",
    summary:
      "Using a typed evidence registry and URL query validation to reorder portfolio evidence predictably—preserving zero-JS navigation and visitor privacy.",
    href: "/?lens=engineering#work",
  },
] as const;

export default function NotesPage() {
  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>NOTES</p>
        <h1 className={styles.title}>
          <span>Engineering notes.</span>{" "}
          <span className={styles.muted}>Short, grounded write-ups.</span>
        </h1>
        <p className={styles.lead}>
          Brief explanations of technical decisions, system boundaries, and
          lessons from building software under real constraints.
        </p>
      </header>

      <ul className={styles.list}>
        {NOTES.map((note) => (
          <li key={note.id} className={styles.row}>
            <div className={styles.body}>
              <span className={styles.eyebrow}>{note.category}</span>
              <h2 className={styles.noteTitle}>
                <Link href={note.href}>{note.title}</Link>
              </h2>
              <p className={styles.noteSummary}>{note.summary}</p>
            </div>
            <Link href={note.href} className={styles.readLink}>
              Read context →
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
