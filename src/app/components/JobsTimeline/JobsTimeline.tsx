import { Timeline } from "./components";
import styles from "./jobsTimeline.module.scss";

const JobsTimeline = () => {
  return (
    <div className={`${styles.container}`}>
      <Timeline />
    </div>
  );
};

export default JobsTimeline;
