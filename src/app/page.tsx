import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { HeroSystemPlate } from "@/components/evidence/HeroSystemPlate";
import { StatusLabel } from "@/components/evidence/StatusLabel";
import { SystemDiagram } from "@/components/evidence/SystemDiagram";
import { LensSelector } from "@/components/lens/LensSelector";
import { EVIDENCE_ITEMS } from "@/content/evidence";
import { LENSES } from "@/content/lenses";
import { CAPABILITY_DIMENSIONS, PROFILE } from "@/content/profile";
import { PROJECTS } from "@/content/projects";
import { resolveBriefing } from "@/lib/briefing/resolver";
import styles from "./page.module.css";

type HomePageProps = {
  searchParams: Promise<{ lens?: string | string[] }>;
};

function findPortraitAsset(): string | null {
  const candidates = [
    "erick-portrait.png",
    "erick-portrait.webp",
    "portrait.png",
    "portrait.webp",
  ];
  for (const file of candidates) {
    if (fs.existsSync(path.join(process.cwd(), "public", "assets", file))) {
      return `/assets/${file}`;
    }
  }
  return null;
}

const HERO_PILLARS = [
  {
    index: "01",
    title: "System Architecture",
    detail: "Multi-surface backends, APIs and offline-first sync boundaries.",
    href: "/?lens=engineering#focus",
  },
  {
    index: "02",
    title: "Security & Limits",
    detail: "Threat-model thinking, honest operational status and recovery.",
    href: "/?lens=reliability#focus",
  },
  {
    index: "03",
    title: "Product Judgment",
    detail: "Problem framing under field, clinical and payment constraints.",
    href: "/?lens=product#focus",
  },
  {
    index: "04",
    title: "Team Delivery",
    detail: "Clear ownership boundaries, handoffs and technical leadership.",
    href: "/?lens=leadership#focus",
  },
] as const;

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const rawLens = Array.isArray(params.lens) ? params.lens[0] : params.lens;
  const portraitSrc = findPortraitAsset();

  const briefing = resolveBriefing({
    requestedLens: rawLens,
    lenses: LENSES,
    projects: PROJECTS,
    evidence: EVIDENCE_ITEMS,
  });

  const featured =
    briefing.featuredProjects.find((p) => p.id === "totoafya") ??
    briefing.featuredProjects[0];
  const secondaryProjects = briefing.featuredProjects.filter(
    (p) => p.id !== featured?.id,
  );

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.heroSection}>
        <div className={`container ${styles.heroSplit}`}>
          <div className={styles.heroCopyLeft}>
            <h1 className={styles.heroHeadline}>
              <span>I build the systems</span>{" "}
              <span className={styles.headlineMuted}>
                behind useful software.
              </span>
            </h1>
            <p className={styles.heroSupporting}>
              {PROFILE.supportingStatement}
            </p>

            <div className={styles.heroActions}>
              <Link href="/#work" className={styles.primaryPill}>
                <span>Explore work</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/work/totoafya" className={styles.ghostPill}>
                <span>TotoAfya dossier</span>
              </Link>
            </div>
          </div>

          <div className={styles.heroMedia}>
            {portraitSrc ? (
              <img
                src={portraitSrc}
                alt="Portrait of Erick Mwangi"
                className={styles.portraitImage}
              />
            ) : (
              <HeroSystemPlate className={styles.heroPlate} />
            )}
          </div>
        </div>
      </section>

      {/* 4-Column Hairline Pillar Strip (directly under hero) */}
      <section className={styles.pillarBand} aria-label="Core focus areas">
        <div className="container">
          <div className={styles.pillarGrid}>
            {HERO_PILLARS.map((pillar) => (
              <Link key={pillar.index} href={pillar.href} className={styles.pillarCell}>
                <span className={styles.eyebrow}>{pillar.index}</span>
                <h2 className={styles.pillarTitle}>{pillar.title}</h2>
                <p className={styles.pillarDetail}>{pillar.detail}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Work */}
      <section
        id="work"
        className={`container ${styles.section}`}
        aria-labelledby="work-heading"
      >
        <div className={styles.sectionHeader}>
          <p className={styles.eyebrow}>SELECTED WORK</p>
          <h2 id="work-heading" className={styles.sectionTitle}>
            <span>Evidence-led engineering.</span>{" "}
            <span className={styles.headlineMuted}>Real constraints.</span>
          </h2>
        </div>

        <div className={styles.lensBarWrap}>
          <LensSelector
            lenses={LENSES}
            activeLens={briefing.activeLens}
            fellBackToOverview={briefing.fellBackToOverview}
          />
        </div>

        {featured && (
          <article className={styles.featuredProject}>
            <div className={styles.featuredCopy}>
              <div className={styles.featuredMeta}>
                <span className={styles.eyebrow}>FEATURED CASE STUDY</span>
                <StatusLabel status={featured.status} />
              </div>

              <h3 className={styles.featuredTitle}>{featured.name}</h3>
              <p className={styles.featuredSummary}>
                {featured.oneLineProblem}
              </p>
              <p className={styles.featuredRole}>{featured.role}</p>

              <div className={styles.featuredLinks}>
                <Link
                  href={`/work/${featured.id}`}
                  className={styles.secondaryPill}
                >
                  <span>View case study</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <figure className={styles.boundaryDiagram}>
              <SystemDiagram projectId={featured.id} className={styles.diagramSvg} />
              <figcaption className={styles.diagramCaption}>
                Mother and clinic apps queue offline writes explicitly before
                syncing with backend services.
              </figcaption>
            </figure>
          </article>
        )}

        {secondaryProjects.length > 0 && (
          <div className={styles.secondaryGrid}>
            {secondaryProjects.map((project) => (
              <article key={project.id} className={styles.secondaryCard}>
                <div className={styles.secondaryTop}>
                  <h3 className={styles.secondaryTitle}>{project.name}</h3>
                  <StatusLabel status={project.status} />
                </div>

                <div className={styles.cardMediaFrame}>
                  <SystemDiagram
                    projectId={project.id}
                    className={styles.diagramSvg}
                  />
                </div>

                <p className={styles.secondarySummary}>
                  {project.oneLineProblem}
                </p>
                <div className={styles.secondaryFooter}>
                  <Link
                    href={`/work/${project.id}`}
                    className={styles.secondaryPill}
                  >
                    <span>Inspect</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Lens-Filtered Evidence */}
      {briefing.items.length > 0 && (
        <section
          className={`container ${styles.section}`}
          aria-labelledby="evidence-heading"
        >
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>EVIDENCE INDEX</p>
            <h2 id="evidence-heading" className={styles.sectionTitle}>
              {briefing.activeLens === "overview" ? (
                <>
                  <span>Indexed artifacts.</span>{" "}
                  <span className={styles.headlineMuted}>
                    Verify every claim.
                  </span>
                </>
              ) : (
                <>
                  <span>Focused on {briefing.lensDefinition.label}.</span>{" "}
                  <span className={styles.headlineMuted}>
                    Ordered by relevance.
                  </span>
                </>
              )}
            </h2>
          </div>

          <ul className={styles.evidenceRows}>
            {briefing.items.map((item) => (
              <li key={item.evidence.id} className={styles.evidenceRow}>
                <div className={styles.evidenceCopy}>
                  <h3 className={styles.evidenceTitle}>
                    {item.evidence.href ? (
                      <Link href={item.evidence.href}>
                        {item.evidence.title}
                      </Link>
                    ) : (
                      item.evidence.title
                    )}
                  </h3>
                  <p className={styles.evidenceSummary}>{item.framingAngle}</p>
                </div>
                <span className={`mono-label ${styles.evidenceKind}`}>
                  {item.evidence.kind}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Capabilities — 2-column dark-matte rows */}
      <section
        id="capabilities"
        className={`container ${styles.section}`}
        aria-labelledby="capabilities-heading"
      >
        <div className={styles.sectionHeader}>
          <p className={styles.eyebrow}>CAPABILITIES</p>
          <h2 id="capabilities-heading" className={styles.sectionTitle}>
            <span>Disciplined execution.</span>{" "}
            <span className={styles.headlineMuted}>Across the stack.</span>
          </h2>
        </div>

        <ul className={styles.capabilityList}>
          {CAPABILITY_DIMENSIONS.map((cap) => (
            <li key={cap.id} className={styles.capabilityRow}>
              <Link
                href={`/?lens=${cap.lens}#focus`}
                scroll={false}
                className={styles.capabilityLink}
              >
                <span className={styles.capabilityName}>{cap.label}</span>
                <span className={styles.capabilityDetail}> — {cap.detail}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
