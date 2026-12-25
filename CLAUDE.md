# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

A one-page portfolio styled as a roll of film. React 19, TypeScript, Vite 7, Tailwind CSS 4. No router, no backend.

## Commands

```sh
npm install
npm run dev      # Vite dev server
npm run build    # type-check (tsc -b), then production build to dist/
npm run lint     # ESLint
npm run preview  # serve the production build
```

There is no test framework. `npm run build` is the only type check; `npm run dev` does not report type errors.

## Architecture

`App.tsx` composes everything: `Reel` (the strip) wraps a sequence of `Frame`s (`Hero`, `About`, `Experience`, one `ProjectFrame` per project, `Contact`).

**Content lives in `src/data/`**, not in components. `profile.ts` holds name, about text, education, skills and links; `experience.ts` holds the jobs; `Projects.ts` holds the project list. A project has either an `image` (imported from `src/assets`) or a `tone`, which shows its title in script on a coloured frame. An empty string for `email`, `link` or `github` on a project hides that link.

Technologies are listed by name (`Tech[]`), and `TechList` draws each with its logo. To use a new one, add its one-colour SVG path to `tech.ts`; an unknown name is a type error.

**Two layouts, one media query.** Wide, landscape screens with motion allowed get the sideways film; everything else gets a normal top-to-bottom page, which is the CSS default. The query is written out twice, as `SIDEWAYS` in `Reel.tsx` and in the "Wide screens" block of `index.css`. The two must stay identical.

**How sideways scrolling works** (`Reel.tsx`): the outer div is given a height of strip travel plus one viewport, `.gate` is sticky, and vertical `scrollY` is mapped 1:1 to a `translate3d` on the strip. Because frames are moved by a transform, the browser's own scrolling to them does not work, so `Reel` handles hash links, back/forward, keyboard focus and horizontal wheel swipes itself. Consequences:

- In-page links must be `<a href="#id">` inside the strip, pointing at a `Frame` `id`. `Reel` picks them up through event delegation.
- `windTo` uses `frame.offsetLeft` as the scroll position, which relies on `.strip` being the frame's offset parent. Don't add positioning or transforms to `.frames`.

**Experience timeline**: `Experience.tsx` turns job dates into `--start`, `--length` and `--row` (overlapping jobs get separate rows), and only the sideways CSS uses them, as a grid with one column per month. Its frame is wider than the screen, so `windTo` aligns such frames to their start instead of centring them. The other layout is a plain list, newest first.

**Developing effect**: `Frame` shows its content colour-inverted until it reaches the middle of the screen, then sets `data-developed="true"` once; `index.css` does the filter transition. The oversized `rootMargin` is deliberate, so that frames skipped by a jump also develop. The effect inverts colours, so a frame background whose negative is close to the film colour `#2b3658` disappears until it develops. Any new section should use `Frame` and pass `labelledBy` with the id of its heading.

**Styling**: Tailwind 4 through the Vite plugin, with no `tailwind.config`. Design tokens are in `@theme` in `index.css`, and custom classes for the film are in `@layer components` there. Utilities in JSX are for small adjustments. In the sideways layout, sizes derive from `--frame-width` and `--frame-height`.
