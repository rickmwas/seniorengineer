import Link from "next/link";
import type { LensDefinition } from "@/lib/briefing/types";
import styles from "./ActiveLensBar.module.css";

type Props = {
  lens: LensDefinition;
  fellBackToOverview: boolean;
};

export function ActiveLensBar({ lens, fellBackToOverview }: Props) {
  return (
    <div className={styles.bar} role="status" aria-live="polite">
      <div className={styles.left}>
        <span className={styles.pill}>
          VIEWING: {lens.label.toUpperCase()}
        </span>
        <span className={styles.question}>{lens.question}</span>
        {fellBackToOverview && (
          <span className={styles.fallback}>
            (Unrecognised lens parameter — showing Overview)
          </span>
        )}
      </div>

      <div className={styles.actions}>
        <Link href="/#lens-selector" className={styles.changeLink}>
          Change view
        </Link>
        {lens.id !== "overview" && (
          <Link href="/" className={styles.clearLink}>
            Reset to Overview
          </Link>
        )}
      </div>
    </div>
  );
}
