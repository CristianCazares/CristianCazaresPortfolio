import { Job } from "@/utils/types";

/**
 * Work history, newest first. The timeline shows this order right to left:
 * the first entry is the current job, the rest fade out towards the left.
 *
 * Dates use "YYYY-MM". Leave `end` out while a job is ongoing.
 * Logos live in /public/img/logos; an entry without `logo` shows a monogram.
 * `accent` is the brand color; the current job's accent tints the card's glow.
 */
export const JOBS: Job[] = [
  {
    id: "atrato",
    company: "Atrato",
    logo: "/img/logos/AtoLogo.png",
    role: "Full-Stack Software Engineer",
    employmentType: "Full-time",
    location: "Remote",
    start: "2024-05",
    // Logo's lavender hue (#d0c8e0), more saturated so it reads as a glow.
    accent: "#9d85d9",
  },
  {
    id: "peppymon",
    company: "Peppymon",
    // logo: "/img/logos/peppymon.png",
    role: "Freelance Full-Stack Engineer",
    employmentType: "Part-time",
    location: "Remote",
    start: "2025-07",
  },
  {
    id: "bosch",
    company: "Bosch",
    // logo: "/img/logos/bosch.png",
    role: "Software Engineer Intern",
    employmentType: "Internship",
    location: "Guadalajara, MX",
    start: "2023-10",
    end: "2024-05",
  },
  {
    id: "altum-x",
    company: "Altum X",
    // logo: "/img/logos/altum-x.png",
    role: "Teacher",
    location: "Culiacán, MX",
    start: "2019-08",
    end: "2020-03",
  },
  {
    id: "culiacan-city-hall",
    company: "Culiacán City Hall",
    // logo: "/img/logos/culiacan-city-hall.png",
    role: "Software Developer",
    location: "Culiacán, MX",
    start: "2019-05",
    end: "2021-03",
  },
];
