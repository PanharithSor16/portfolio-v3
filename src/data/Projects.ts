import portfolioImage from "../assets/portfolio.jpg";

export type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Live site. Leave empty to hide the link. */
  link: string;
  /** Source code. Leave empty to hide the link. */
  github: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "Portfolio website",
    description:
      "The site you are looking at. It is built with React, TypeScript, Vite and Tailwind CSS.",
    image: portfolioImage,
    imageAlt: "The opening frame of this website, with the name Sor Panharith in script lettering",
    link: "",
    github: "https://github.com/PanharithSor16/portfolio-v3",
  },
];
