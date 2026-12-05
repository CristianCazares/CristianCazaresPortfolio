import { StaticImageData } from "next/image";

export type BulletPoint = {
  emoticon?: string;
  text: string;
  src?: StaticImageData;
  alt?: string;
};

export type Tag =
  | "AI"
  | "VR"
  | "3D"
  | "Hackathon"
  | "React"
  | "NextJS"
  | "Full Stack Contributions"
  | "Mobile"
  | "Web"
  | "Unity";

export type ProjectBasicInfo = {
  title: string;
  subtitle: string;
  url: string;
  image: StaticImageData | "";
  backColor?: `#${string}`;
  tags?: Tag[];
  award?: string;
};

/** Month in "YYYY-MM" format, e.g. "2024-05". */
export type YearMonth = `${number}-${number}`;

export type Job = {
  /** Stable key, also usable later as a URL slug. */
  id: string;
  company: string;
  /** Path under /public, e.g. "/img/logos/atrato.png". Optional: without it a monogram is shown. */
  logo?: string;
  role: string;
  /** e.g. "Full-time", "Internship", "Freelance". */
  employmentType?: string;
  /** e.g. "Remote", "Guadalajara, MX". */
  location?: string;
  start: YearMonth;
  /** Omit while the job is ongoing. */
  end?: YearMonth;
  /** Brand color. The current job's accent tints the timeline card's glow. */
  accent?: `#${string}`;
};

export type Tech = {
  tag: string;
  color: `#${string}`;
};

export type TechKey =
  | "typescript"
  | "nextjs"
  | "axios"
  | "carbonDesign"
  | "sass"
  | "fastAPI"
  | "python"
  | "pandas"
  | "numpy"
  | "reactjs"
  | "unity"
  | "c#"
  | "agentpy"
  | "nodejs"
  | "reactNative"
  | "firebase"
  | "expressjs"
  | "documentDB"
  | "back4App"
  | "tailwind"
  | "oculusSDK"
  | "blender";
