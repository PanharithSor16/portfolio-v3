import portfolioImage from "../assets/portfolio.jpg";
import type { Tech } from "./tech";

type ProjectBase = {
  id: number;
  title: string;
  description: string;
  tools: Tech[];
  /** Live site. Leave empty to hide the link. */
  link: string;
  /** Source code. Leave empty to hide the link. */
  github: string;
};

/** A project shows its image or, without one, its title in script on a coloured frame. */
export type Project = ProjectBase &
  ({ image: string; imageAlt: string } | { image?: undefined; tone: "sand" | "blue" });

export const projects: Project[] = [
  {
    id: 1,
    title: "PromoKh",
    description:
      "A web app for discovering promotions and discounts. Shoppers find discounted products, and businesses post their own offers.",
    tools: ["Java", "Spring Boot", "Next.js", "Tailwind CSS", "MongoDB", "AWS S3"],
    tone: "sand",
    link: "https://promokh.vercel.app/",
    github: "",
  },
  {
    id: 3,
    title: "Portfolio website",
    description: "The site you are looking at, a page that winds like a roll of film.",
    tools: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    image: portfolioImage,
    imageAlt: "The opening frame of this website, with the name Sor Panharith in script lettering",
    link: "",
    github: "https://github.com/PanharithSor16/portfolio-v3",
  },
];
