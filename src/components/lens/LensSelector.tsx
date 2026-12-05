import Link from "next/link";
import type { LensDefinition, LensId } from "@/lib/briefing/types";
import styles from "./LensSelector.module.css";

type Props = {
  lenses: readonly LensDefinition[];
  activeLens: LensId;
  fellBackToOverview?: boolean;
};

export function LensSelector({
  lenses,
  activeLens,
  fellBackToOverview = false,
}: Props) {
  const current = lenses.find((l) => l.id === activeLens) ?? lenses[0];

  return (
    <section
      id="focus"
      className={styles.wrapper}
      aria-labelledby="focus-heading"
    >
      <div className={styles.headerRow}>
        <p id="focus-heading" className="mono-label">
          EXPLORE BY FOCUS
        </p>
        {current && current.id !== "overview" && (
          <Link href="/" scroll={false} className={styles.resetLink}>
            Reset to Overview
          </Link>
        )}
      </div>

      <nav aria-label="Context lenses" className={styles.tabRail}>
        {lenses.map((lens) => {
          const isActive = lens.id === activeLens;
          const href = lens.id === "overview" ? "/" : `/?lens=${lens.id}`;
          return (
            <Link
              key={lens.id}
              href={href}
              scroll={false}
              className={styles.tab}
              data-active={isActive}
              aria-current={isActive ? "true" : undefined}
            >
              {lens.label}
            </Link>
          );
        })}
      </nav>

      {current && (
        <p className={styles.activeSummary} role="status" aria-live="polite">
          <span className={styles.activeLabel}>Viewing: {current.label}</span>
          <span className={styles.separator} aria-hidden="true">
            —
          </span>
          <span>{current.question}</span>
          {fellBackToOverview && (
            <span className={styles.fallback}> (defaulted to Overview)</span>
          )}
        </p>
      )}
    </section>
  );
}
