"use client";

import { useState } from "react";
import { SystemDiagram } from "@/components/evidence/SystemDiagram";
import { PROJECTS } from "@/content/projects";
import styles from "./OsApps.module.css";

export function ArchitectureApp() {
  const [selectedId, setSelectedId] = useState("totoafya");
  const project = PROJECTS.find((p) => p.id === selectedId) ?? PROJECTS[0];

  return (
    <div className={styles.stack}>
      <div className={styles.tabRow}>
        {PROJECTS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={styles.tabBtn}
            data-active={p.id === selectedId}
            onClick={() => setSelectedId(p.id)}
          >
            {p.name}
          </button>
        ))}
      </div>

      {project && (
        <div className={styles.card}>
          <SystemDiagram projectId={project.id} className={styles.diagramSvg} />
          <p className={styles.muted}>{project.problem}</p>
          {project.constraints.length > 0 && (
            <pre className={styles.pre}>
              {project.constraints.map((c) => `• ${c}`).join("\n")}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}
