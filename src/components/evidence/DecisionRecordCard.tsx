import type { DecisionRecord } from "@/lib/briefing/types";
import styles from "./DecisionRecordCard.module.css";

type Props = {
  index: number;
  record: DecisionRecord;
};

export function DecisionRecordCard({ index, record }: Props) {
  const code = `DR-${String(index + 1).padStart(2, "0")}`;
  return (
    <article className={styles.record}>
      <header className={styles.header}>
        <span className="mono-label">{code}</span>
        <h3 className={styles.title}>{record.title}</h3>
      </header>

      <p className={styles.context}>{record.context}</p>

      <dl className={styles.grid}>
        <div className={styles.block}>
          <dt className="mono-label">CONSTRAINTS</dt>
          <dd>
            <ul className={styles.list}>
              {record.constraints.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </dd>
        </div>

        <div className={styles.block}>
          <dt className="mono-label">ALTERNATIVES CONSIDERED</dt>
          <dd>
            <ol className={styles.list}>
              {record.alternatives.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ol>
          </dd>
        </div>

        <div className={styles.block}>
          <dt className="mono-label">DECISION</dt>
          <dd className={styles.decisionText}>{record.decision}</dd>
        </div>

        <div className={styles.block}>
          <dt className="mono-label">TRADE-OFFS &amp; STATUS</dt>
          <dd>
            <ul className={styles.list}>
              {record.tradeoffs.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className={styles.statusNote}>{record.resultOrStatus}</p>
          </dd>
        </div>
      </dl>
    </article>
  );
}
