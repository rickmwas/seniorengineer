"use client";

import Link from "next/link";
import { StatusLabel } from "@/components/evidence/StatusLabel";
import { EVIDENCE_ITEMS } from "@/content/evidence";
import { LENSES } from "@/content/lenses";
import { PROJECTS } from "@/content/projects";
import { resolveBriefing } from "@/lib/briefing/resolver";
import { OS_USERS, type OsUserId } from "@/lib/os/users";
import styles from "./OsApps.module.css";

type Props = {
  userId: OsUserId;
};

export function DossierApp({ userId }: Props) {
  const user = OS_USERS[userId];
  const briefing = resolveBriefing({
    requestedLens: user.lens,
    lenses: LENSES,
    projects: PROJECTS,
    evidence: EVIDENCE_ITEMS,
  });

  return (
    <div className={styles.stack}>
      <p className={styles.meta}>
        PERSONA VIEW: {user.roleTitle} · LENS: {briefing.activeLens.toUpperCase()}
      </p>

      {briefing.featuredProjects.map((project) => (
        <article key={project.id} className={styles.card}>
          <div className={styles.rowBetween}>
            <h3 className={styles.title}>{project.name}</h3>
            <StatusLabel status={project.status} />
          </div>
          <p className={styles.muted}>{project.oneLineProblem}</p>
          <div className={styles.rowBetween}>
            <span className={styles.meta}>{project.role}</span>
            <Link href={`/work/${project.id}`} className={styles.meta}>
              Open full page →
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
