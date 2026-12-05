"use client";

import Link from "next/link";
import { OS_USERS, type OsUserId } from "@/lib/os/users";
import styles from "./DisplayManager.module.css";

type Props = {
  onSelectUser: (user: OsUserId) => void;
};

const PERSONAS: OsUserId[] = ["recruiter", "founder", "guest"];

export function DisplayManager({ onSelectUser }: Props) {
  return (
    <div className={styles.screen}>
      <div className={styles.panel}>
        <header className={styles.header}>
          <div className={styles.topMeta}>
            <span className={styles.mono}>SYS-PORTFOLIO · DISPLAY MANAGER</span>
            <Link href="/" className={styles.webLink}>
              Standard Web View →
            </Link>
          </div>
          <h1 className={styles.title}>Select session</h1>
          <p className={styles.subtitle}>
            Each user profile opens a tailored workspace, filesystem, and set of
            applications. No password required.
          </p>
        </header>

        <div className={styles.grid}>
          {PERSONAS.map((id) => {
            const user = OS_USERS[id];
            return (
              <button
                key={id}
                type="button"
                className={styles.userCard}
                onClick={() => onSelectUser(id)}
              >
                <div className={styles.cardTop}>
                  <span className={styles.host}>{user.hostLabel}</span>
                  <span className={styles.uid}>UID {user.uid}</span>
                </div>
                <p className={styles.role}>{user.roleTitle}</p>
                <p className={styles.goal}>{user.goal}</p>
                <span className={styles.enterHint}>Open session →</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
