"use client";

import Link from "next/link";
import { useState, type PointerEvent as ReactPointerEvent } from "react";
import { ArchitectureApp } from "@/components/os-apps/ArchitectureApp";
import { DossierApp } from "@/components/os-apps/DossierApp";
import { FilesApp } from "@/components/os-apps/FilesApp";
import { SandboxApp } from "@/components/os-apps/SandboxApp";
import { TerminalApp } from "@/components/os-apps/TerminalApp";
import {
  isValidOsUser,
  OS_USERS,
  type OsAppId,
  type OsUserId,
} from "@/lib/os/users";
import { BootloaderScreen } from "./BootloaderScreen";
import { DisplayManager } from "./DisplayManager";
import styles from "./DesktopEnvironment.module.css";

type WindowState = {
  id: OsAppId;
  title: string;
  x: number;
  y: number;
  z: number;
};

const APP_TITLES: Record<OsAppId, string> = {
  dossier: "Projects & Dossiers",
  terminal: "Bash Terminal",
  architecture: "Architecture Viewer",
  sandbox: "Live System Sandbox",
  files: "File Explorer",
};

const DOCK_APPS: OsAppId[] = [
  "dossier",
  "terminal",
  "architecture",
  "sandbox",
  "files",
];

function createInitialWindows(userId: OsUserId): WindowState[] {
  const apps = OS_USERS[userId].autoLaunchApps;
  return apps.map((id, idx) => ({
    id,
    title: APP_TITLES[id],
    x: 40 + idx * 44,
    y: 28 + idx * 36,
    z: idx + 1,
  }));
}

type Props = {
  initialUser?: string | null;
};

export function DesktopEnvironment({ initialUser }: Props) {
  const validInitial = isValidOsUser(initialUser) ? initialUser : null;
  const [stage, setStage] = useState<"bootloader" | "display_manager" | "desktop">(
    validInitial ? "desktop" : "bootloader",
  );
  const [activeUser, setActiveUser] = useState<OsUserId | null>(validInitial);
  const [windows, setWindows] = useState<WindowState[]>(() =>
    validInitial ? createInitialWindows(validInitial) : [],
  );
  const [activeMobileApp, setActiveMobileApp] = useState<OsAppId>(
    validInitial ? OS_USERS[validInitial].autoLaunchApps[0] ?? "dossier" : "dossier",
  );
  const [topZ, setTopZ] = useState(10);

  function loginAs(user: OsUserId) {
    setActiveUser(user);
    setStage("desktop");
    setWindows(createInitialWindows(user));
    setActiveMobileApp(OS_USERS[user].autoLaunchApps[0] ?? "dossier");
    setTopZ(10);
  }

  function focusWindow(id: OsAppId) {
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, z: nextZ } : w)),
    );
    setActiveMobileApp(id);
  }

  function openApp(id: OsAppId) {
    setActiveMobileApp(id);
    setWindows((prev) => {
      const exists = prev.find((w) => w.id === id);
      const nextZ = topZ + 1;
      setTopZ(nextZ);
      if (exists) {
        return prev.map((w) => (w.id === id ? { ...w, z: nextZ } : w));
      }
      return [
        ...prev,
        {
          id,
          title: APP_TITLES[id],
          x: 64 + prev.length * 28,
          y: 36 + prev.length * 24,
          z: nextZ,
        },
      ];
    });
  }

  function closeWindow(id: OsAppId) {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  }

  function handleDragStart(
    id: OsAppId,
    e: ReactPointerEvent<HTMLDivElement>,
  ) {
    if ((e.target as HTMLElement).closest("button")) return;
    focusWindow(id);
    const startX = e.clientX;
    const startY = e.clientY;
    const targetWin = windows.find((w) => w.id === id);
    if (!targetWin) return;
    const originX = targetWin.x;
    const originY = targetWin.y;

    function onMove(ev: PointerEvent) {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      setWindows((prev) =>
        prev.map((w) =>
          w.id === id
            ? { ...w, x: Math.max(8, originX + dx), y: Math.max(8, originY + dy) }
            : w,
        ),
      );
    }

    function onUp() {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    }

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  }

  if (stage === "bootloader") {
    return <BootloaderScreen onBootUser={loginAs} />;
  }

  if (stage === "display_manager" || !activeUser) {
    return <DisplayManager onSelectUser={loginAs} />;
  }

  const user = OS_USERS[activeUser];

  function renderAppBody(id: OsAppId) {
    switch (id) {
      case "dossier":
        return <DossierApp userId={activeUser!} />;
      case "terminal":
        return (
          <TerminalApp
            userId={activeUser!}
            onSwitchUser={loginAs}
            onOpenApp={openApp}
          />
        );
      case "architecture":
        return <ArchitectureApp />;
      case "sandbox":
        return <SandboxApp />;
      case "files":
        return <FilesApp userId={activeUser!} />;
    }
  }

  return (
    <div className={styles.desktop}>
      {/* Top Panel */}
      <div className={styles.topPanel}>
        <div className={styles.panelLeft}>
          <span className={styles.sessionBadge}>
            {user.hostLabel} (UID {user.uid})
          </span>
        </div>

        <div className={styles.panelActions}>
          <button
            type="button"
            className={styles.panelBtn}
            onClick={() => {
              setActiveUser(null);
              setStage("display_manager");
            }}
          >
            Switch User
          </button>
          <Link href="/" className={styles.panelLink}>
            Standard Web View
          </Link>
        </div>
      </div>

      {/* Mobile Tab Launcher (< 768px) */}
      <div className={styles.mobileView}>
        <nav aria-label="OS Applications" className={styles.mobileTabs}>
          {DOCK_APPS.map((id) => (
            <button
              key={id}
              type="button"
              className={styles.mobileTab}
              data-active={activeMobileApp === id}
              onClick={() => openApp(id)}
            >
              {APP_TITLES[id]}
            </button>
          ))}
        </nav>
        <div className={styles.mobileContent}>
          {renderAppBody(activeMobileApp)}
        </div>
      </div>

      {/* Desktop Window Area (>= 768px) */}
      <div className={styles.workspace}>
        {windows.map((win) => (
          <section
            key={win.id}
            aria-label={win.title}
            className={styles.window}
            style={{
              left: `${win.x}px`,
              top: `${win.y}px`,
              zIndex: win.z,
            }}
            onMouseDown={() => focusWindow(win.id)}
          >
            <div
              className={styles.titleBar}
              onPointerDown={(e) => handleDragStart(win.id, e)}
            >
              <span className={styles.windowTitle}>{win.title}</span>
              <button
                type="button"
                className={styles.closeBtn}
                aria-label={`Close ${win.title}`}
                onClick={() => closeWindow(win.id)}
              >
                ×
              </button>
            </div>
            <div className={styles.windowBody}>{renderAppBody(win.id)}</div>
          </section>
        ))}

        {/* Bottom App Dock */}
        <nav aria-label="Application Dock" className={styles.dock}>
          {DOCK_APPS.map((id) => {
            const isOpen = windows.some((w) => w.id === id);
            return (
              <button
                key={id}
                type="button"
                className={styles.dockBtn}
                data-open={isOpen}
                onClick={() => openApp(id)}
              >
                {APP_TITLES[id]}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
