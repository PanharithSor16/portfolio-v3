# Sor Panharith's portfolio

A one-page portfolio that runs like a roll of film. On wide screens, scrolling down winds the film sideways. On phones, and for visitors who prefer reduced motion, the film runs top to bottom.

Built with React, TypeScript, Vite and Tailwind CSS.

## Run it

```sh
npm install
npm run dev
```

`npm run build` makes the production build, and `npm run lint` checks the code.

## Change the content

- `src/data/profile.ts` holds your name, intro, about text, education, skills, links and email address. The email link stays hidden while the address is empty.
- `src/data/experience.ts` holds your jobs, newest first. The dates set where each job sits on the timeline and how long its bar is.
- `src/data/tech.ts` holds the technology logos. Add one here before you name a new technology in the other files.
- `src/data/Projects.ts` holds the projects. Each entry becomes one frame. Put its image in `src/assets`, or leave the image out and pick a `tone` to show the title in script lettering.
