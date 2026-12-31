# Seragit

English and Arabic website for Seragit, a software engineering company based in Cairo, Egypt. Built with React, TypeScript, React Router and Vite. The site serves fonts, project images and team artwork locally.

## Development

Use Node.js 22 or 24 and npm.

```sh
npm ci
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

The build runs TypeScript checks before generating `dist/`. Configure the host to serve `index.html` for client routes including `/projects/onjet`, `/projects/doroub` and `/projects/med`.

## Content

- `src/app/engineers.ts` contains profiles in both languages. The technical lead stands in the center. The full-length portraits in `public/crew/` use a 2:3 aspect ratio. Original reference files are excluded from Git.
- `src/app/Characters.tsx` animates the illustrated cast. Each transparent sheet under `public/cast/` has four expressions. The corresponding pixel boundaries in `src/app/frames.ts` keep the chin aligned with the collar.
- `src/app/Studio.tsx` runs the homepage story at `/#story`. It starts with a short Hello World program. The next two chapters open the logistics and travel case studies.
- `src/app/Services.tsx` connects five services to an illustrated map at `/#services` and `/services`. The buttons run local simulations. `src/app/ServiceArt.tsx` places traffic, water and building effects in the 1536 × 1024 coordinates of `public/cairo-night.webp`.
- `src/app/PageCrew.tsx` runs the simulated error scene on `/projects` and the hanging characters on the other pages. Skip the intro with Escape or the onscreen button. The swing on `/solutions` drops after three seconds. Replay it with the circular arrow.
- `src/app/projects.ts` and `public/work/` provide the project gallery, detail pages and silent showreel.
- `src/app/news.ts` contains the bilingual news archive.
- `src/app/Footer.tsx` validates the project brief and prepares a draft in the visitor’s email app. Visitors can also copy the text. No mail credentials or server are required.
- `src/app/locale.ts` defines the navigation. English is the default. Language preference is stored in the browser.

The site respects the operating system’s reduced motion setting. To replay the team entrance, open `/#team` and choose **Replay assembly**. Open `/team` to see the illustrated lineup and switch between each engineer’s cartoon and portrait.

## Original project

[Ahmed Nabil](https://github.com/AhmedNabil2002) · [Repository](https://github.com/AhmedNabil2002/seragit) · [Original Figma design](https://www.figma.com/design/RB3hzWPS0cTdrdZ3H9H7so/Programming-Company-Website-Design)
