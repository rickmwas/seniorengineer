import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AskGuideButton } from "@/components/guide/AskGuideButton";
import { PageHero } from "@/components/layout/PageHero";
import { DecisionRecordCard } from "@/components/evidence/DecisionRecordCard";
import { StatusLabel } from "@/components/evidence/StatusLabel";
import { SystemDiagram } from "@/components/evidence/SystemDiagram";
import { PROJECTS } from "@/content/projects";
import { filterPublicProjects } from "@/lib/briefing/visibility";
import styles from "./page.module.css";

type DossierPageProps = {
  params: Promise<{ project: string }>;
};

export function generateStaticParams() {
  return filterPublicProjects(PROJECTS).map((project) => ({
    project: project.id,
  }));
}

export async function generateMetadata({
  params,
}: DossierPageProps): Promise<Metadata> {
  const { project: projectId } = await params;
  const project = filterPublicProjects(PROJECTS).find((p) => p.id === projectId);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: `${project.name} — Project Dossier`,
    description: project.oneLineProblem,
  };
}

export default async function ProjectDossierPage({ params }: DossierPageProps) {
  const { project: projectId } = await params;
  const project = filterPublicProjects(PROJECTS).find((p) => p.id === projectId);

  if (!project) {
    notFound();
  }

  const chapters = [
    { id: "understand", label: "01 / Understand" },
    { id: "experience", label: "02 / Experience" },
    { id: "inspect", label: "03 / Inspect & Decisions" },
    { id: "ownership", label: "04 / Ownership" },
    { id: "verification", label: "05 / Verification & Limits" },
  ];

  return (
    <article className={`container ${styles.page}`}>
      <PageHero
        breadcrumb={
          <>
            <Link href="/work">← Work</Link>
            <span className="mono-label">PROJECT DOSSIER / {project.id.toUpperCase()}</span>
            <StatusLabel status={project.status} />
          </>
        }
        title={project.name}
        lead={project.summary}
        actions={
          <AskGuideButton
            className="pill-primary"
            label={`Ask about ${project.name}`}
            prompt={`Walk me through ${project.name}`}
          />
        }
        visual={
          <img
            src={`/assets/${project.id}.jpg`}
            alt={`${project.name} preview`}
            style={{
              width: "100%",
              aspectRatio: "16 / 10",
              objectFit: "cover",
              borderRadius: "var(--radius-media)",
              border: "1px solid var(--color-line)",
            }}
          />
        }
      />

      <div className={styles.header}>
        {/* Fact strip: only confirmed or explicitly marked fields */}
        <dl className={styles.factStrip}>
          <div className={styles.factItem}>
            <dt className="mono-label">ROLE</dt>
            <dd>{project.role}</dd>
          </div>
          {project.team && (
            <div className={styles.factItem}>
              <dt className="mono-label">TEAM</dt>
              <dd>{project.team}</dd>
            </div>
          )}
          {project.period && (
            <div className={styles.factItem}>
              <dt className="mono-label">PERIOD</dt>
              <dd>{project.period}</dd>
            </div>
          )}
          <div className={styles.factItem}>
            <dt className="mono-label">VISIBILITY</dt>
            <dd>{project.visibility.toUpperCase()}</dd>
          </div>
        </dl>
      </div>

      <div className={styles.layout}>
        <aside className={styles.sidebar} aria-label="Dossier index">
          <nav className={styles.indexNav}>
            <p className="mono-label">EVIDENCE INDEX</p>
            <ol className={styles.indexList}>
              {chapters.map((chapter) => (
                <li key={chapter.id}>
                  <a href={`#${chapter.id}`} className={styles.indexLink}>
                    {chapter.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className={styles.narrative}>
          {/* 01 / Understand */}
          <section id="understand" className={styles.section}>
            <p className="mono-label">DEPTH 01 / UNDERSTAND</p>
            <h2 className={styles.sectionTitle}>Problem &amp; Constraints</h2>
            <p className={styles.bodyText}>{project.problem}</p>

            {project.constraints.length > 0 && (
              <div className={styles.subBlock}>
                <h3 className={styles.subTitle}>Key Constraints</h3>
                <ul className={styles.bulletList}>
                  {project.constraints.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {project.approach.length > 0 && (
              <div className={styles.subBlock}>
                <h3 className={styles.subTitle}>Approach</h3>
                <ul className={styles.bulletList}>
                  {project.approach.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* 02 / Experience */}
          <section id="experience" className={styles.section}>
            <p className="mono-label">02 / System Flow</p>
            <h2 className={styles.sectionTitle}>Workflow &amp; Architecture</h2>
            <div className={styles.workbenchExhibit}>
              <SystemDiagram projectId={project.id} />
            </div>
          </section>

          {/* 03 / Inspect */}
          <section id="inspect" className={styles.section}>
            <p className="mono-label">03 / Inspect</p>
            <h2 className={styles.sectionTitle}>Key Decisions</h2>

            <div className={styles.decisionsList}>
              {project.decisions.map((decision, idx) => (
                <DecisionRecordCard
                  key={decision.id}
                  index={idx}
                  record={decision}
                />
              ))}
            </div>
          </section>

          {/* 04 / Ownership */}
          <section id="ownership" className={styles.section}>
            <p className="mono-label">04 / OWNERSHIP</p>
            <h2 className={styles.sectionTitle}>Personal vs. Team Contribution</h2>

            <div className={styles.ownershipGrid}>
              <div className={styles.ownershipBox}>
                <h3 className={styles.subTitle}>What I personally owned</h3>
                <ul className={styles.bulletList}>
                  {project.personalContribution.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              {project.teamContribution && project.teamContribution.length > 0 && (
                <div className={styles.ownershipBox}>
                  <h3 className={styles.subTitle}>Team &amp; Collaborators</h3>
                  <ul className={styles.bulletList}>
                    {project.teamContribution.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>

          {/* 05 / Verification & Limits */}
          <section id="verification" className={styles.section}>
            <p className="mono-label">05 / VERIFICATION &amp; LIMITS</p>
            <h2 className={styles.sectionTitle}>Outcomes &amp; Current Limitations</h2>

            <div className={styles.subBlock}>
              <h3 className={styles.subTitle}>Verified &amp; Pending Outcomes</h3>
              <ul className={styles.bulletList}>
                {project.outcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className={styles.subBlock}>
              <h3 className={styles.subTitle}>Known Limitations</h3>
              <ul className={styles.bulletList}>
                {project.limitations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
