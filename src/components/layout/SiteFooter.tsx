"use client";

import Link from "next/link";
import { useGuide } from "@/components/guide/GuideContext";
import { PROFILE } from "@/content/profile";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  const { openGuide } = useGuide();

  const publicLinks = [
    PROFILE.links.email
      ? { label: "Email", href: `mailto:${PROFILE.links.email}` }
      : null,
    PROFILE.links.github
      ? { label: "GitHub", href: PROFILE.links.github }
      : null,
    PROFILE.links.linkedin
      ? { label: "LinkedIn", href: PROFILE.links.linkedin }
      : null,
    PROFILE.links.cv ? { label: "Résumé", href: PROFILE.links.cv } : null,
  ].filter((item): item is { label: string; href: string } => item !== null);

  return (
    <footer className={styles.footer} id="contact">
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <p className={styles.name}>{PROFILE.name}</p>
          <p className={styles.note}>
            Software Engineer &amp; Technical Lead. No visitor tracking,
            analytics or profiling.
          </p>
        </div>

        <nav aria-label="Contact and guide" className={styles.links}>
          {publicLinks.map((item) => (
            <a key={item.label} href={item.href} className={styles.link}>
              {item.label}
            </a>
          ))}
          <Link href="/about" className={styles.link}>
            About
          </Link>
          <button
            type="button"
            className={styles.guideLink}
            onClick={() => openGuide()}
          >
            Ask the guide
          </button>
        </nav>
      </div>
    </footer>
  );
}
