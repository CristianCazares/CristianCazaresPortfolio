import { CSSProperties } from "react";
import Link from "next/link";
import { Timeline } from "./components";
import styles from "./jobsTimeline.module.scss";
import { JOBS } from "@/lib/Jobs";

const JobsTimeline = () => {
  // JOBS is newest first, so the current job's color lights the card.
  // Without an accent the card simply has no glow.
  const accent = JOBS[0]?.accent;

  return (
    // The whole card links to the resume page.
    // data-timeline-card lets the items react to hovering anywhere on the card.
    <Link
      href="/resume"
      aria-label="Work experience: see my full resume"
      className={styles.container}
      data-timeline-card
      style={accent ? ({ "--accent": accent } as CSSProperties) : undefined}
    >
      {accent && <div className={styles.glow} aria-hidden="true" />}
      <Timeline />
      <span className={styles.cta} aria-hidden="true">
        Full resume <span className={styles.arrow}>→</span>
      </span>
    </Link>
  );
};

export default JobsTimeline;
