import type { Tech } from "./tech";

type Profile = {
  firstName: string;
  lastName: string;
  /** One or two sentences under your name. */
  intro: string;
  about: string[];
  education: { degree: string; school: string; years: string };
  /** Technologies show their logos. Other skills are plain text. */
  skills: { area: string; items: Tech[] | string }[];
  github: string;
  linkedin: string;
  /** Leave empty to keep the email link off the page. */
  email: string;
};

export const profile: Profile = {
  firstName: "Sor",
  lastName: "Panharith",
  intro: "Software engineer at Marunix Cambodia, building web, mobile and desktop applications.",
  about: [
    "I'm a software engineer who likes building systems that businesses run on.",
    "I work across the stack, from understanding what people need to delivering the tool they use every day. I'm always exploring new technology and looking for practical ways to put it to work.",
  ],
  education: {
    degree: "Bachelor of Software Engineering",
    school: "Kirirom Institute of Technology",
    years: "2019 to 2023",
  },
  skills: [
    { area: "Web", items: ["React", "Next.js", "Vue", "Tailwind CSS"] },
    { area: "Mobile", items: ["Flutter", "Android"] },
    { area: "Backend", items: ["Spring Boot", "Node.js", ".NET"] },
    { area: "Desktop", items: [".NET"] },
    { area: "Languages", items: ["Java", "C#", "JavaScript", "Python"] },
    { area: "Tools", items: ["Claude"] },
    { area: "Teamwork", items: "Problem solving, time management, team building" },
  ],
  github: "https://github.com/PanharithSor16",
  linkedin: "https://www.linkedin.com/in/panharith-sor-850aa1245/",
  email: "panharithsor16@gmail.com",
};
