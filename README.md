# Personal Portfolio — Dmitriy Dymovskiy

Single-page bilingual (EN/RU) developer portfolio built with **React 19 + Vite 8 + TypeScript + Tailwind CSS 4**.
The product specification lives in [`spec.md`](./spec.md).

## Quick start

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check + production build (outputs to dist/)
npm run preview   # serve the production build locally
npm run typecheck # TypeScript check only
```

## Where to update content

All public content lives in typed data files — no need to touch components:

| File | Purpose |
|---|---|
| `src/content/profile.ts` | Name, title, location, CV path, contact links |
| `src/content/skills.ts` | Skill categories and items |
| `src/content/experience.ts` | Work experience entries (IT experience only) |
| `src/content/projects.ts` | Project cards (each has an `enabled` flag) |
| `src/i18n/en.ts` | English section labels, headings and body copy |
| `src/i18n/ru.ts` | Russian translation (must mirror `en.ts` exactly) |

Technology, company and product names are intentionally not translated.

## Replacing the CV (most important maintenance task)

1. Take the final CV PDF.
2. Replace `public/cv/Dmitriy_Dymovskiy_CV.pdf` with the new file — **keep the same filename and URL**.
3. Test locally: `npm run build && npm run preview`, open the site and download the CV.
4. Commit and deploy; the public download URL never changes.

> The PDF currently in `public/cv/` is a **placeholder** generated for development
> only. It must be replaced with the real CV before production release.

## Language switching

- English is the default language (`index.html` has `lang="en"`).
- The EN/RU switcher updates all visible copy without reloading the page.
- The choice is persisted in `localStorage` (`portfolio:lang`), and
  `document.documentElement.lang` stays in sync.

## Owner-provided items required before production

Edit `src/content/profile.ts` when these become available:

- [ ] Final CV PDF (replace the placeholder, see above)
- [ ] Confirmed email address
- [ ] LinkedIn profile URL
- [ ] GitHub profile URL (optional)
- [ ] Professional photo (optional — the layout currently uses an "DD" monogram)
- [ ] Final verified skills list (check `src/content/skills.ts` against the CV)
- [ ] Verified Scand responsibilities and achievements (check `src/content/experience.ts`)
- [ ] Approval of project descriptions and confirmation they are safe to disclose (check `src/content/projects.ts`)
- [ ] Production domain — then set `og:url`, `rel="canonical"` in `index.html`, and the domain in `public/robots.txt` and `public/sitemap.xml`

Missing optional links are never rendered as fake placeholders.

## SEO / social sharing

- Title, description, Open Graph and Twitter card metadata are in `index.html`.
- The Open Graph preview image is `public/og-image.png` (1200×630, dark background with a lime accent, no portrait).
- `public/robots.txt` and `public/sitemap.xml` point to the production domain (TODO above).
- After deployment, verify the preview with LinkedIn's Post Inspector; refresh the cached preview if needed.

## Deployment to Vercel

1. Push the repository to GitHub.
2. In Vercel, **Add New → Project** and import the repository — Vercel auto-detects Vite.
3. Framework preset: **Vite** · Build command: `npm run build` · Output directory: `dist`.
4. Deploy, verify HTTPS, metadata preview and the CV download (including on mobile).
5. Optionally attach a custom domain and update the SEO TODOs above.

No environment variables are required.
