import TimelineItem from "../TimelineItem/TimelineItem";
import styles from "./timeline.module.scss";
import { JOBS } from "@/lib/Jobs";

const Timeline = () => {
  // JOBS is newest first; the timeline reads oldest -> newest, left to right.
  const jobs = [...JOBS].reverse();
  const lastIndex = jobs.length - 1;

  return (
    <ol className={styles.container} aria-label="Work experience">
      {jobs.map((job, i) => (
        <TimelineItem
          key={job.id}
          job={job}
          depth={lastIndex - i}
          isCurrent={i === lastIndex}
        />
      ))}
    </ol>
  );
};

export default Timeline;
