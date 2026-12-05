import { CSSProperties } from "react";
import { Timeline } from "./components";
import styles from "./jobsTimeline.module.scss";
import { JOBS } from "@/lib/Jobs";

const JobsTimeline = () => {
  // JOBS is newest first, so the current job's color lights the card.
  // Without an accent the card simply has no glow.
  const accent = JOBS[0]?.accent;

  return (
    // data-timeline-card lets the items react to hovering anywhere on the card.
    <div
      className={styles.container}
      data-timeline-card
      style={accent ? ({ "--accent": accent } as CSSProperties) : undefined}
    >
      {accent && <div className={styles.glow} aria-hidden="true" />}
      <Timeline />
    </div>
  );
};

export default JobsTimeline;
