import type { Tech } from "./tech";

export type Job = {
  title: string;
  /** Company or kind of role. */
  place: string;
  /** First month, as "YYYY-MM". */
  start: string;
  /** Last month, as "YYYY-MM". Leave out for a current job. */
  end?: string;
  description: string;
  tools: Tech[];
};

/** Newest first. */
export const jobs: Job[] = [
  {
    title: "Full-stack developer",
    place: "Marunix Cambodia",
    start: "2024-03",
    description:
      "I build internal web and desktop applications that support the organization's daily operations. I work from what staff need to tools that help them work more efficiently.",
    tools: ["Java", "Spring Boot", "React", "Vue", "SQL Server", "Tailwind CSS", "C#", ".NET"],
  },
  {
    title: "Odoo maintenance",
    place: "Internship",
    start: "2022-11",
    end: "2023-08",
    description:
      "I maintained an Odoo system and helped staff with point of sale and other modules.",
    tools: ["Odoo 13", "PostgreSQL"],
  },
  {
    title: "Mobile and web developer",
    place: "Training and internship",
    start: "2022-01",
    end: "2023-07",
    description:
      "I worked on a mobile app for managing stock and on PromoKh, a web app for finding promotions.",
    tools: ["Flutter", "Dart", "Firebase", "Spring Boot", "Next.js", "MongoDB", "AWS S3", "Figma"],
  },
];
