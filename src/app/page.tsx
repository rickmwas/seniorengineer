import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { AskGuideButton } from "@/components/guide/AskGuideButton";
import { ArcGallery, type ArcItem } from "@/components/ui/arc-gallery";
import { PROJECTS } from "@/content/projects";
import { filterPublicProjects } from "@/lib/briefing/visibility";
import styles from "./page.module.css";

function findAsset(candidates: readonly string[]): string | null {
  for (const file of candidates) {
    if (fs.existsSync(path.join(process.cwd(), "public", "assets", file))) {
      return `/assets/${file}`;
    }
  }
  return null;
}

export default function HomePage() {
  const portraitSrc = findAsset([
    "erick-portrait.png",
    "erick-portrait.webp",
    "portrait.png",
    "portrait.webp",
  ]);

  const projects = filterPublicProjects(PROJECTS);
  const arcItems: ArcItem[] = projects.map((project) => {
    const customImage = findAsset([
      `${project.id}.png`,
      `${project.id}.webp`,
      `${project.id}.jpg`,
      `${project.id}-ui.svg`,
    ]);

    return {
      image: customImage ?? `/assets/${project.id}-ui.svg`,
      title: project.name,
      caption: project.oneLineProblem,
      href: `/work/${project.id}`,
    };
  });

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.heroSection}>
        <div className={styles.heroBg} aria-hidden="true">
          <img
            src="/assets/hero-code.jpg"
            alt=""
            className={styles.heroBgImage}
          />
          <div className={styles.heroBgScrim} />
        </div>
        <div className={`container ${styles.heroSplit}`}>
          <div className={styles.heroCopy}>
            <h1 className={styles.heroHeadline}>
              I build software that works in the real world.
            </h1>
            <p className={styles.heroSupporting}>
              Software engineering, system design and technical team leadership.
            </p>

            <div className={styles.heroActions}>
              <AskGuideButton
                className={styles.primaryAction}
                label="Ask the guide"
              />
              <Link href="/#work" className={styles.secondaryAction}>
                <span>Explore work</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className={styles.heroVisual}>
            {portraitSrc ? (
              <img
                src={portraitSrc}
                alt="Portrait of Erick Mwangi"
                className={styles.portraitImage}
              />
            ) : (
              <div
                className={styles.visualSlot}
                role="img"
                aria-label="Owner portrait or product visual slot"
              >
                <span className={styles.slotLabel}>PORTRAIT / PRODUCT VISUAL</span>
                <span className={styles.slotHint}>
                  Awaiting authentic asset at public/assets/erick-portrait.png
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Selected Work — ArcGallery */}
      <section id="work" className={styles.workSection} aria-labelledby="work-heading">
        <ArcGallery
          items={arcItems}
          curve={1}
          split={1}
          parallax={1}
          ratio={1.48}
          accent="#f5f5f7"
          ink="rgba(161, 166, 175, 0.88)"
          titleWeight={500}
          captionWeight={400}
          cursor={<span className={styles.arcCursor}>View</span>}
        >
          <div className={`container ${styles.arcHeader}`}>
            <p className={styles.eyebrow}>SELECTED WORK</p>
            <h2 id="work-heading" className={styles.sectionTitle}>
              <span>Selected work.</span>{" "}
              <span className={styles.titleMuted}>Scroll or drag.</span>
            </h2>
          </div>
        </ArcGallery>
      </section>
    </div>
  );
}
