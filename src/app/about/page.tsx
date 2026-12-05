import type { Metadata } from "next";
import Link from "next/link";
import { AskGuideButton } from "@/components/guide/AskGuideButton";
import { PageHero } from "@/components/layout/PageHero";
import { CAPABILITY_DIMENSIONS, PROFILE } from "@/content/profile";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About & Contact",
  description:
    "Profile, engineering focus, and contact information for Erick Mwangi.",
};

export default function AboutPage() {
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
    PROFILE.links.cv ? { label: "Résumé (PDF)", href: PROFILE.links.cv } : null,
  ].filter((item): item is { label: string; href: string } => item !== null);

  return (
    <div className={`container ${styles.page}`}>
      <PageHero
        eyebrow="ABOUT & CONTACT"
        title={`${PROFILE.name}.`}
        titleMuted="Software Engineer & Technical Lead."
        lead={PROFILE.supportingStatement}
        backgroundImage="/assets/hero-desk.jpg"
        actions={
          <>
            <AskGuideButton
              className="pill-primary"
              label="Ask about leadership"
              prompt="How have I led teams?"
            />
            <Link href="/work" className="pill-ghost">
              Explore work →
            </Link>
          </>
        }
      />

      <div className={styles.grid}>
        <section className={styles.card} aria-labelledby="focus-areas">
          <p className={styles.eyebrow}>PRACTICE</p>
          <h2 id="focus-areas" className={styles.cardTitle}>
            Focus areas
          </h2>
          <ul className={styles.capList}>
            {CAPABILITY_DIMENSIONS.map((cap) => (
              <li key={cap.id}>
                <Link href={`/?lens=${cap.lens}#work`}>
                  <strong>{cap.label}</strong> — {cap.detail}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.card} aria-labelledby="contact-links">
          <p className={styles.eyebrow}>PROFILES</p>
          <h2 id="contact-links" className={styles.cardTitle}>
            Links &amp; privacy
          </h2>
          {publicLinks.length > 0 && (
            <ul className={styles.linkList}>
              {publicLinks.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={styles.pillLink}>
                    <span>{item.label}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
          <p className={styles.bodyText}>
            Looking for 2027 software engineering attachment and technical
            leadership opportunities.
          </p>
          <p className={styles.privacyNote}>
            This site runs without visitor tracking, cookies, or third-party
            analytics.
          </p>
        </section>
      </div>
    </div>
  );
}
