# Personal Portfolio — Dmitriy Dmovskiy

**[Live demo →](https://personal-portfolio-ashen-eight-42.vercel.app/)**

Single-page bilingual (EN/RU) developer portfolio built with
**React 19 + Vite 8 + TypeScript (strict) + Tailwind CSS 4**. Deployed on Vercel.

## Quick start

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check + production build (outputs to dist/)
npm run preview   # serve the production build locally
```

## Content editing

All content lives in `src/content/content.json` (typed by `SiteContent` in
`src/types.ts`): `profile`, `ui`, `skills`, `experience`, `projects`.

- UI copy for both languages is under `ui` — always update `en` and `ru`
  together (accessed via `useLanguage()` from `src/i18n/LanguageContext.tsx`).
- Technology, company and product names are never translated.
- Projects have an `enabled` flag; missing optional links are never rendered
  as fake placeholders.

## Replacing the CV (most important maintenance task)

1. Replace `public/cv/Dmitriy_Dmovskiy_CV.pdf` with the new file —
   **keep the same filename and URL**.
2. Test locally: `npm run build && npm run preview`, then download the CV.
3. Commit and deploy; the public download URL never changes.

## Remaining before final release

- [ ] Replace the placeholder CV PDF in `public/cv/` with the real CV
- [ ] Set the production domain in `og:url` / `rel="canonical"` (`index.html`),
      `public/robots.txt` and `public/sitemap.xml`
