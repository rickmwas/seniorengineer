"use client";

import { useState } from "react";
import { OS_USERS, type OsUserId } from "@/lib/os/users";
import styles from "./OsApps.module.css";

type Props = {
  userId: OsUserId;
};

export function FilesApp({ userId }: Props) {
  const user = OS_USERS[userId];
  const [selectedPath, setSelectedPath] = useState(user.files[0]?.path ?? "");
  const activeFile =
    user.files.find((f) => f.path === selectedPath) ?? user.files[0];

  return (
    <div className={styles.stack}>
      <p className={styles.meta}>
        DIRECTORY: {user.homeDir} &amp; /opt/projects ({user.files.length} files)
      </p>

      <div className={styles.tabRow}>
        {user.files.map((file) => (
          <button
            key={file.path}
            type="button"
            className={styles.tabBtn}
            data-active={file.path === activeFile?.path}
            onClick={() => setSelectedPath(file.path)}
          >
            {file.name}
          </button>
        ))}
      </div>

      {activeFile && (
        <div className={styles.card}>
          <div className={styles.rowBetween}>
            <span className={styles.meta}>{activeFile.path}</span>
            <span className={styles.meta}>{activeFile.permissions}</span>
          </div>
          <pre className={styles.pre}>{activeFile.content}</pre>
        </div>
      )}
    </div>
  );
}
