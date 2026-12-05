"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useGuide } from "@/components/guide/GuideContext";
import { PROFILE } from "@/content/profile";
import styles from "./SiteHeader.module.css";

const NAV_ITEMS = [
  { label: "Work", href: "/work", matchPrefix: "/work" },
  { label: "About", href: "/about", matchPrefix: "/about" },
  { label: "Contact", href: "/#contact", matchPrefix: "/#contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const { openGuide } = useGuide();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.wordmark}>
          <span className={styles.monogram} aria-hidden="true">
            {PROFILE.monogram}
          </span>
          <span className={styles.name}>ERICK MWANGI</span>
        </Link>

        <div className={styles.actions}>
          <nav className={styles.desktopNav} aria-label="Primary">
            <ul className={styles.navList}>
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.matchPrefix === "/work"
                    ? pathname.startsWith("/work")
                    : pathname === item.matchPrefix;
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={styles.navLink}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            className={styles.guideButton}
            onClick={() => openGuide()}
          >
            Ask the guide
          </button>

          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className={styles.mobileNav}
          aria-label="Mobile primary"
        >
          <ul className={styles.mobileList}>
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={styles.mobileLink}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
