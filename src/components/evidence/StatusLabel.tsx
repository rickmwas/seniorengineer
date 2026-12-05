import type { EvidenceStatus } from "@/lib/briefing/types";
import styles from "./StatusLabel.module.css";

const PUBLIC_STATUS_LABELS: Record<EvidenceStatus, string> = {
  verified: "Active",
  "in-progress": "Case study in progress",
  planned: "Prototype",
  historical: "Archived",
  private: "Private",
};

type Props = {
  status: EvidenceStatus;
};

export function StatusLabel({ status }: Props) {
  return (
    <span className={styles.label} data-status={status}>
      {PUBLIC_STATUS_LABELS[status]}
    </span>
  );
}
