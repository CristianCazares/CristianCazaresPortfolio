import { CSSProperties } from "react";
import Image from "next/image";
import styles from "./timelineItem.module.scss";
import { Job } from "@/utils/types";

const BLUR_STEP = 0.7;
const FADE_STEP = 0.22;
const MIN_OPACITY = 0.3;

interface Props {
  job: Job;
  depth: number;
}

const TimelineItem = ({ job, depth }: Props) => {
  const isPresent = !job.end;

  return (
    <div
      className={`${styles.container} ${isPresent && styles.present}`}
      style={
        {
          "--blur": `${depth * BLUR_STEP}px`,
          "--fade": Math.max(MIN_OPACITY, 1 - depth * FADE_STEP),
        } as CSSProperties
      }
    >
      <h3 className={`${styles.timespan}`}>
        {job.start} - {job.end ?? "Present"}
      </h3>
      <div className={`${styles.rail}`}>
        <div className={`${styles.circle}`}></div>
      </div>
      <div className={`${styles.companyContainer}`}>
        {job.logo && (
          <div className={`${styles.logoContainer}`}>
            <Image
              className={styles.logo}
              src={job.logo}
              alt={`${job.company} logo`}
              width={32}
              height={32}
            />
          </div>
        )}
        <h1>{job.company}</h1>
      </div>
      <div className={styles.descriptionContainer}>
        <h2>{job.role}</h2>
        <h3>{job.employmentType}</h3>
        <p>{job.description}</p>
      </div>
    </div>
  );
};

export default TimelineItem;
