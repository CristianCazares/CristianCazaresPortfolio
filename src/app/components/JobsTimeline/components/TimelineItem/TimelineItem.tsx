import { CSSProperties } from "react";
import Image from "next/image";
import styles from "./timelineItem.module.scss";
import { Job } from "@/utils/types";
import { formatYearMonth } from "@/utils/formatYearMonth";

const BLUR_STEP = 0.7;
const FADE_STEP = 0.22;
const MIN_OPACITY = 0.3;

interface Props {
  job: Job;
  /** 0 for the current job, growing towards the oldest. Drives blur and fade. */
  depth: number;
  isCurrent: boolean;
}

const TimelineItem = ({ job, depth, isCurrent }: Props) => {
  const timespan = `${formatYearMonth(job.start)} – ${
    job.end ? formatYearMonth(job.end) : "Present"
  }`;
  const meta = [job.employmentType, job.location].filter(Boolean).join(" · ");

  return (
    <li
      className={`${styles.container} ${isCurrent ? styles.present : ""}`}
      style={
        {
          "--blur": `${depth * BLUR_STEP}px`,
          "--fade": Math.max(MIN_OPACITY, 1 - depth * FADE_STEP),
        } as CSSProperties
      }
    >
      <p className={styles.timespan}>{timespan}</p>
      <div className={styles.rail} aria-hidden="true">
        <div className={styles.circle}></div>
      </div>
      <div className={styles.companyContainer}>
        <div className={styles.logoContainer} aria-hidden="true">
          {job.logo ? (
            <Image
              className={styles.logo}
              src={job.logo}
              alt=""
              width={24}
              height={24}
            />
          ) : (
            <span className={styles.monogram}>{job.company.charAt(0)}</span>
          )}
        </div>
        <p className={styles.company}>{job.company}</p>
      </div>
      <p className={styles.role}>{job.role}</p>
      {meta && <p className={styles.meta}>{meta}</p>}
    </li>
  );
};

export default TimelineItem;
