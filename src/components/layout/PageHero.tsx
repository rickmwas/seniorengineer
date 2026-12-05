import type { ReactNode } from "react";
import styles from "./PageHero.module.css";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  titleMuted?: string;
  lead: string;
  breadcrumb?: ReactNode;
  actions?: ReactNode;
  visual?: ReactNode;
  backgroundImage?: string;
};

export function PageHero({
  eyebrow,
  title,
  titleMuted,
  lead,
  breadcrumb,
  actions,
  visual,
  backgroundImage = "/assets/hero-code.jpg",
}: PageHeroProps) {
  return (
    <header className={styles.hero}>
      {backgroundImage && (
        <div className={styles.bgLayer} aria-hidden="true">
          <img src={backgroundImage} alt="" className={styles.bgImage} />
          <div className={styles.bgScrim} />
        </div>
      )}

      <div className={`container ${styles.inner} ${visual ? styles.split : styles.single}`}>
        <div className={styles.copy}>
          {breadcrumb && <div className={styles.breadcrumb}>{breadcrumb}</div>}
          {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
          <h1 className={styles.title}>
            <span>{title}</span>
            {titleMuted ? (
              <>
                {" "}
                <span className={styles.muted}>{titleMuted}</span>
              </>
            ) : null}
          </h1>
          <p className={styles.lead}>{lead}</p>
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>

        {visual && <div className={styles.visual}>{visual}</div>}
      </div>
    </header>
  );
}
