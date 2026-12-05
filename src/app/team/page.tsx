import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Team",
  description:
    "How work moved across teams: ownership boundaries, collaboration, and delivery.",
};

const TEAM_STORIES = [
  {
    id: "totoafya-collab",
    context: "TotoAfya · Multi-surface product",
    goal: "Align mother-facing, clinic/nurse, and backend data boundaries around maternal health workflows.",
    personalOwnership:
      "Multi-surface architecture, offline mutation queue design, and security investigation scoping.",
    teamContext:
      "Cross-disciplinary collaboration across engineering, product, and clinical workflows.",
    href: "/work/totoafya#ownership",
  },
  {
    id: "timey-team",
    context: "Timey · 4-person engineering team",
    goal: "Build a shared schedule and timetable management system across a React Native app and a web admin panel.",
    personalOwnership:
      "Co-owned mobile and administrative workflow integration and API boundaries.",
    teamContext:
      "Four-person class team coordinating shared data models and release milestones.",
    href: "/work",
  },
  {
    id: "terrasept-kumksa",
    context: "TerraSept & KUMKSA · Technical & Organisational Leadership",
    goal: "Lead technical direction and coordinate student/community engineering initiatives.",
    personalOwnership:
      "Architecture decisions, workstream scoping, and technical coordination across contributors.",
    teamContext:
      "Separating software engineering leadership from general organisational responsibilities.",
    href: "/about",
  },
] as const;

export default function TeamPage() {
  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>TEAM &amp; LEADERSHIP</p>
        <h1 className={styles.title}>
          <span>How work moves.</span>{" "}
          <span className={styles.muted}>Ownership &amp; handoffs.</span>
        </h1>
        <p className={styles.lead}>
          How individual engineering work connects to broader team delivery
          across products and student organisations.
        </p>
      </header>

      <div className={styles.list}>
        {TEAM_STORIES.map((story) => (
          <article key={story.id} className={styles.card}>
            <div className={styles.topRow}>
              <span className={styles.eyebrow}>{story.context}</span>
              <Link href={story.href} className={styles.inlineLink}>
                Related work →
              </Link>
            </div>
            <h2 className={styles.goal}>{story.goal}</h2>

            <dl className={styles.split}>
              <div className={styles.col}>
                <dt className={styles.eyebrow}>INDIVIDUAL CONTRIBUTION</dt>
                <dd className={styles.bodyText}>{story.personalOwnership}</dd>
              </div>
              <div className={styles.col}>
                <dt className={styles.eyebrow}>TEAM CONTEXT</dt>
                <dd className={styles.bodyText}>{story.teamContext}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}
