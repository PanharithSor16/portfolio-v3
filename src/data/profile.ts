type Profile = {
  firstName: string;
  lastName: string;
  /** One or two sentences under your name. */
  intro: string;
  github: string;
  /** Leave empty to keep the email link off the page. */
  email: string;
};

export const profile: Profile = {
  firstName: "Sor",
  lastName: "Panharith",
  intro: "Welcome to my portfolio. It runs like a roll of film, one project to a frame.",
  github: "https://github.com/PanharithSor16",
  email: "",
};
