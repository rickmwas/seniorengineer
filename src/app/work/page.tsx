import type { Metadata } from "next";
import Link from "next/link";
import { AskGuideButton } from "@/components/guide/AskGuideButton";
import { PageHero } from "@/components/layout/PageHero";
import { StatusLabel } from "@/components/evidence/StatusLabel";
import { SystemDiagram } from "@/components/evidence/SystemDiagram";
import { PROJECTS } from "@/content/projects";
import { filterPublicProjects } from "@/lib/briefing/visibility";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected engineering projects, system architecture, constraints, and decision records.",
};

export default function WorkIndexPage() {
  const projects = filterPublicProjects(PROJECTS);
  const [flagship, ...rest] = projects;

  return (
    <div className={`container ${styles.page}`}>
      <PageHero
        eyebrow="WORK INDEX"
        title="Selected projects."
        titleMuted="Depth over volume."
        lead="Projects covering maternal health offline sync, smallholder agriculture workflows, and payment state systems."
        backgroundImage="/assets/hero-workspace.jpg"
        actions={
          <>
            <AskGuideButton
              className="pill-primary"
              label="Tour strongest work"
              prompt="Show me the strongest engineering work"
            />
            <Link href="/work/totoafya" className="pill-ghost">
              Open TotoAfya →
            </Link>
          </>
        }
      />

      {flagship && (
        <article className={styles.flagship}>
          <div className={styles.flagshipCopy}>
            <div className={styles.flagshipMeta}>
              <span className={styles.eyebrow}>FLAGSHIP</span>
              <StatusLabel status={flagship.status} />
            </div>
            <h2 className={styles.flagshipTitle}>{flagship.name}</h2>
            <p className={styles.flagshipSummary}>{flagship.summary}</p>
            <p className={styles.roleLine}>{flagship.role}</p>

            <div className={styles.actions}>
              <Link href={`/work/${flagship.id}`} className={styles.primaryPill}>
                <span>View case study</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className={styles.flagshipVisual}>
            <SystemDiagram projectId={flagship.id} className={styles.cardVisual} />
          </div>
        </article>
      )}

      {rest.length > 0 && (
        <section className={styles.listSection} aria-label="Additional projects">
          {rest.map((project) => (
            <article key={project.id} className={styles.row}>
              <div className={styles.rowBody}>
                <div className={styles.rowTop}>
                  <h2 className={styles.rowTitle}>{project.name}</h2>
                  <StatusLabel status={project.status} />
                </div>
                <p className={styles.rowSummary}>{project.oneLineProblem}</p>
                <p className={styles.roleLine}>{project.role}</p>
              </div>
              <Link href={`/work/${project.id}`} className={styles.secondaryPill}>
                <span>Inspect</span>
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
