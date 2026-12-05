import type { Metadata } from "next";
import Link from "next/link";
import { DecisionRecordCard } from "@/components/evidence/DecisionRecordCard";
import { HeroSystemPlate } from "@/components/evidence/HeroSystemPlate";
import { SystemDiagram } from "@/components/evidence/SystemDiagram";
import { PROJECTS } from "@/content/projects";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Engineering",
  description:
    "System architecture, offline sync boundaries, security reviews, and technical decision records.",
};

export default function EngineeringPage() {
  const totoafya = PROJECTS.find((p) => p.id === "totoafya");

  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.headerSplit}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>ENGINEERING</p>
          <h1 className={styles.title}>
            <span>System architecture.</span>{" "}
            <span className={styles.muted}>Boundaries &amp; verification.</span>
          </h1>
          <p className={styles.lead}>
            How client surfaces, offline queues, payment states, and security
            boundaries are structured across projects.
          </p>
        </div>
        <div className={styles.headerVisual}>
          <HeroSystemPlate className={styles.sculptureImg} />
        </div>
      </header>

      {/* Exhibit 01: TotoAfya Sync & Surface Boundaries */}
      <section className={styles.section} aria-labelledby="exhibit-sync">
        <div className={styles.sectionMeta}>
          <span className={styles.eyebrow}>01 · ARCHITECTURE</span>
          <Link href="/work/totoafya" className={styles.inlineLink}>
            TotoAfya case study →
          </Link>
        </div>
        <h2 id="exhibit-sync" className={styles.sectionTitle}>
          Multi-surface separation &amp; offline mutation queue
        </h2>

        <div className={styles.exhibitGrid}>
          <div className={styles.exhibitCopy}>
            <p className={styles.bodyText}>
              Mother-facing tracking and nurse/facility workflows run on
              separate surfaces so each interface handles only the data required
              for its role.
            </p>
            <p className={styles.bodyText}>
              In low-connectivity clinics, writes go into an explicit client
              mutation queue rather than silent background caching, keeping
              local vs. synced states clear.
            </p>
          </div>

          <figure className={styles.diagramBox}>
            <SystemDiagram projectId="totoafya" className={styles.diagramSvg} />
            <figcaption className={styles.caption}>
              Mother and clinic surfaces queue offline writes before syncing with
              backend services.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Exhibit 02: Security & Operational Limits */}
      <section className={styles.section} aria-labelledby="exhibit-security">
        <div className={styles.sectionMeta}>
          <span className={styles.eyebrow}>02 · SECURITY &amp; LIMITS</span>
        </div>
        <h2 id="exhibit-security" className={styles.sectionTitle}>
          Separating code-level fixes from hosted database state
        </h2>
        <div className={styles.twoCol}>
          <div className={styles.card}>
            <p className={styles.eyebrow}>APPLICATION</p>
            <h3 className={styles.cardTitle}>Code &amp; local checks</h3>
            <p className={styles.bodyText}>
              Code-level remediation, privacy-sensitive data boundaries, and
              automated checks are verified in the repository.
            </p>
          </div>
          <div className={styles.card}>
            <p className={styles.eyebrow}>HOSTED INFRASTRUCTURE</p>
            <h3 className={styles.cardTitle}>Database recovery</h3>
            <p className={styles.bodyText}>
              TotoAfya’s hosted database migration and production hardening are
              in progress and kept distinct from local code readiness.
            </p>
          </div>
        </div>
      </section>

      {/* Exhibit 03: Unpreset Pay */}
      <section className={styles.section} aria-labelledby="exhibit-payments">
        <div className={styles.sectionMeta}>
          <span className={styles.eyebrow}>03 · PAYMENT STATE</span>
          <Link href="/work/unpreset-pay" className={styles.inlineLink}>
            Unpreset Pay →
          </Link>
        </div>
        <h2 id="exhibit-payments" className={styles.sectionTitle}>
          Payment lifecycle, webhooks &amp; tenant isolation
        </h2>
        <div className={styles.exhibitGrid}>
          <p className={styles.bodyText}>
            Models explicit checkout, pending STK push, confirmed, and failed
            states, with signature checks, idempotent webhook processing, and
            scoped tenant/app keys.
          </p>
          <figure className={styles.diagramBox}>
            <SystemDiagram
              projectId="unpreset-pay"
              className={styles.diagramSvg}
            />
          </figure>
        </div>
      </section>

      {/* Decision Records */}
      {totoafya && totoafya.decisions.length > 0 && (
        <section className={styles.section} aria-labelledby="decisions-heading">
          <div className={styles.sectionMeta}>
            <span className={styles.eyebrow}>DECISIONS</span>
          </div>
          <h2 id="decisions-heading" className={styles.sectionTitle}>
            Key architectural trade-offs
          </h2>
          <div className={styles.decisionsList}>
            {totoafya.decisions.map((decision, idx) => (
              <DecisionRecordCard
                key={decision.id}
                index={idx}
                record={decision}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
