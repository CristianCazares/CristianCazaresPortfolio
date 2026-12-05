import { YearMonth } from "@/utils/types";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** "2024-05" -> "May 2024". Parsed by hand so the server's timezone can't shift the month. */
export const formatYearMonth = (value: YearMonth): string => {
  const [year, month] = value.split("-").map(Number);
  return `${MONTHS[month - 1]} ${year}`;
};
