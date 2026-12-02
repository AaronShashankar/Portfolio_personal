# Aaron Shasankar — Portfolio

Personal portfolio built with Next.js 16 (App Router), TypeScript and Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (all pages are static)
npm run lint
```

## Editing content

All text lives in `src/content/`. Edit a file, push, and the site rebuilds.

| What | File |
| --- | --- |
| Name, tagline, bio, email, social links, résumé, photos | `src/content/profile.ts` |
| Jobs and highlights | `src/content/experience.ts` |
| Tech on the 3D spiral | `src/content/stack.ts` |
| "Why me?" cards | `src/content/reasons.ts` |
| Projects (card + case study page) | `src/content/projects/*.mdx` |

- **Add a project:** copy one of the `.mdx` files, rename it (the file name becomes the URL, e.g. `/work/my-app`), and edit the frontmatter and body.
- **Links you don't have yet** (LinkedIn, résumé, live demos): leave them as `""` and their buttons stay hidden.
- **Résumé:** put `resume.pdf` in `public/` and set `links.resume` to `"/resume.pdf"`.
- **Photos:** replace the files in `public/images/` (keep the names, or update `profile.ts`).
- **New tech icon:** add it to the map in `src/components/TechIcon.tsx`, then use its key in `stack.ts`.

## Where things are

- `src/components/Hero.tsx` — loader, dot-grid background, hero
- `src/components/Stack.tsx` — 3D spiral and the laser beam
- `src/components/Work.tsx`, `ProjectCarousel.tsx` — projects box and carousel
- `src/components/Footer.tsx`, `WaveLettering.tsx` — footer with the wave text
- `src/app/work/[slug]/page.tsx` — case study pages

Animations respect the visitor's "reduce motion" setting, and the canvas effects pause when off-screen.
