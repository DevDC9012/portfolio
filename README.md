# ~/portfolio — developer portfolio

A React + TypeScript portfolio with terminal-inspired navigation, local typography, responsive section routes and data-driven project records.

## Requirements
- Node.js 20+
- npm or pnpm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Personalize before publishing
1. Edit `src/data/profile.ts`: name, location, learning focus and public contact links. Review the draft introduction and about copy.
2. Edit `src/data/projects.ts`: verify your role, problem statements, status, team size and any repository/demo URLs. Do not add URLs until they work.
3. Edit `src/data/skills.ts`: replace `[todo]` proficiency levels only with levels you can support in an interview.
4. Edit `src/data/experience.ts`: add the verified hackathon event name and dates, then add other verified entries.

## Update the social preview image
1. Add an original or licensed image to `src/assets/` named `hero-source.jpg`, `hero-source.png` or `hero-source.webp`.
2. Run `npm run image:hero` (also run automatically during `npm run build`).
3. The script creates `public/hero-dithered.webp`, which is used by the Open Graph and Twitter preview metadata.
4. If no source image exists, the script creates a procedural placeholder. Replace it before publishing if you want a personal portrait or photograph.

## Theme
Use the day/night control in the header to switch the monochrome theme. The selection is saved in localStorage; night mode is the default.

## Sitemap
Set `VITE_SITE_URL` to the deployed origin before building to generate `public/sitemap.xml` and add its location to `robots.txt`:
```bash
VITE_SITE_URL=https://your-domain.example npm run build
```

## Notes
- Portfolio content lives in typed files under `src/data/`.
- Missing personal details are marked `[todo]`; optional links are omitted until supplied.
- The simulated terminal is navigation only and does not execute shell commands.
- The app is a Vite SPA. Route metadata is updated client-side; route content is not server-rendered in the initial HTML. For stronger crawler indexing, add prerendering or SSR when a deployment domain is available.
