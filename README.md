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

- `src/data/profile.ts` holds your name, intro, GitHub link and email address. The email link stays hidden while the address is empty.
- `src/data/Projects.ts` holds the projects. Each entry becomes one frame. Put its image in `src/assets`.
- `src/App.tsx` has a blank placeholder frame. Delete it once your projects are in.
