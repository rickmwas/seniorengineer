import { PROFILE } from "@/content/profile";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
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

        {publicLinks.length > 0 && (
          <nav aria-label="External profiles" className={styles.links}>
            {publicLinks.map((item) => (
              <a key={item.label} href={item.href} className={styles.link}>
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </footer>
  );
}
