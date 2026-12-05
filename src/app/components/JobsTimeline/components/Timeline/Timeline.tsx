import TimelineItem from "../TimelineItem/TimelineItem";
import styles from "./timeline.module.scss";
import { JOBS } from "@/lib/Jobs";

const Timeline = () => {
  const lastIndex = JOBS.length - 1;

  return (
    <div className={`${styles.container}`}>
      {JOBS.map((job, i) => (
        <TimelineItem key={`Job${i}`} job={job} depth={lastIndex - i} />
      ))}
    </div>
  );
};

export default Timeline;
