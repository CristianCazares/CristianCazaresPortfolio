import { CSSProperties } from "react";
import styles from "./experienceTimeline.module.scss";
import { EXPERIENCES } from "@/lib/Experience";

const FIRST_POSITION = 10;
const LATEST_POSITION = 78;
const BLUR_STEP = 0.7;
const FADE_STEP = 0.22;
const MIN_OPACITY = 0.3;

interface Props {
  backColor?: `#${string}`;
}

const ExperienceTimeline = ({ backColor }: Props) => {
  const lastIndex = EXPERIENCES.length - 1;

  const positionOf = (i: number) =>
    lastIndex === 0
      ? LATEST_POSITION
      : FIRST_POSITION + ((LATEST_POSITION - FIRST_POSITION) * i) / lastIndex;

  return (
    <div className={styles.container} style={{ backgroundColor: backColor }}>
      <h2 className={styles.title}>Experience</h2>
      <div
        className={styles.track}
        style={
          {
            "--latest": `${LATEST_POSITION}%`,
            "--count": EXPERIENCES.length,
          } as CSSProperties
        }
      >
        <div className={styles.linePast} />
        <div className={styles.lineFuture} />
        <ol className={styles.items}>
          {EXPERIENCES.map((experience, i) => {
            const depth = lastIndex - i;
            const isLatest = depth === 0;
            const isPresent = !experience.end;

            return (
              <li
                key={`Experience${i}`}
                className={`${styles.item} ${isLatest && styles.latest}`}
                style={
                  {
                    "--pos": `${positionOf(i)}%`,
                    "--blur": `${depth * BLUR_STEP}px`,
                    "--fade": Math.max(MIN_OPACITY, 1 - depth * FADE_STEP),
                  } as CSSProperties
                }
              >
                <span className={styles.dot} />
                <span className={styles.date}>
                  {experience.start} — {experience.end ?? "Present"}
                  {isPresent && <span className={styles.nowBadge}>Now</span>}
                </span>
                <div className={styles.info}>
                  <p className={styles.role}>{experience.role}</p>
                  <p className={styles.company}>{experience.company}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
};

export default ExperienceTimeline;
