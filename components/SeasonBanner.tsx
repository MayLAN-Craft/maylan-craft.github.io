import { seasonBanner } from "@/lib/site";
import styles from "./SeasonBanner.module.css";

const COLUMNS = 72;
const ROWS = 12;

function ridge(i: number, seed: number, base: number, amp: number) {
  const n =
    Math.sin(i * 0.31 + seed) +
    0.6 * Math.sin(i * 0.83 + seed * 2.3) +
    0.3 * Math.sin(i * 2.1 + seed * 0.7);
  return Math.max(1, Math.round(base + amp * n));
}

const columns = Array.from({ length: COLUMNS }, (_, i) => i);

/** Snowy blocky mountain ridge adapted from maylan-3rd-season Hero */
function SnowTerrain() {
  return (
    <svg
      viewBox={`0 0 ${COLUMNS} ${ROWS}`}
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={styles.terrain}
    >
      {columns.map((i) => {
        const h = ridge(i, 1.7, 6.5, 2.2);
        return <rect key={`b${i}`} x={i} y={ROWS - h} width={1.04} height={h} fill="#16324a" />;
      })}
      {columns.map((i) => {
        const h = ridge(i, 4.2, 3.6, 1.4);
        const y = ROWS - h;
        return (
          <g key={`f${i}`}>
            <rect x={i} y={y} width={1.04} height={h} fill="#2c6d99" />
            <rect x={i} y={y + 1} width={1.04} height={1} fill="#5fa8d3" />
            <rect x={i} y={y} width={1.04} height={1} fill="#eef9ff" />
          </g>
        );
      })}
    </svg>
  );
}

export function SeasonBanner() {
  return (
    <section className={styles.wrap} aria-labelledby="season-3-heading">
      <div className={styles.banner}>
        <div className={`${styles.snow} ${styles.snowFar}`} aria-hidden="true" />
        <SnowTerrain />
        <div className={`${styles.snow} ${styles.snowNear}`} aria-hidden="true" />

        <div className={styles.content}>
          <div className={styles.info}>
            <div className={styles.meta}>
              <span className={styles.badge}>{seasonBanner.badge}</span>
              <span className={styles.eyebrow}>{seasonBanner.eyebrow}</span>
            </div>

            <h2 id="season-3-heading" className={styles.title}>
              {seasonBanner.title}
            </h2>

            <p className={styles.text}>{seasonBanner.text}</p>

            <ul className={styles.chips} aria-label="Главные новинки 3 сезона">
              {seasonBanner.highlights.map((item) => (
                <li key={item} className={styles.chip}>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.action}>
            <a
              href={seasonBanner.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cta}
            >
              <span>{seasonBanner.cta}</span>
              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
