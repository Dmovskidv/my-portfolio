# AGENTS.md

Single-page bilingual (EN/RU) developer portfolio: React 19 + Vite 8 + TypeScript (strict) + Tailwind CSS 4.
Product spec: `spec.md` (gitignored — exists locally only, don't rely on it being in the repo).

## Commands

- `npm run dev` — dev server
- `npm run build` — `tsc --noEmit` + Vite build to `dist/`; **this is the verification step** (no tests, no linter exist)
- `npm run typecheck` — TypeScript check only
- `npm run preview` — serve the production build

## Content editing (biggest gotcha)

- ALL content lives in **`src/content/content.json`** (keys: `profile`, `ui`, `skills`, `experience`, `projects`), typed by `SiteContent` in `src/types.ts` and re-exported from `src/content/index.ts`.
- The README's "Where to update content" table is **stale** — `src/content/profile.ts`, `skills.ts`, `experience.ts`, `projects.ts` and `src/i18n/en.ts`/`ru.ts` do **not** exist.
- UI copy for both languages is under `ui` in content.json, accessed via `useLanguage()` from `src/i18n/LanguageContext.tsx`. Always update `en` and `ru` together. Default language is `en`; choice persisted in `localStorage` (`portfolio:lang`). Technology/company/product names are never translated.
- Projects have an `enabled` flag; missing optional links are never rendered as fake placeholders — omit them.

## TypeScript quirks

- Strict + `noUnusedLocals` + `noUnusedParameters` + `verbatimModuleSyntax`: use `import type` for type-only imports; unused vars fail the build.
- `content.json` is imported via `resolveJsonModule` — edits must satisfy `SiteContent`.

## Styling

- Tailwind 4 via `@tailwindcss/vite` — **no `tailwind.config.*`**. Design tokens are CSS variables in `@theme` in `src/index.css` (dark bg, lime accent `#a3e635`). Use tokens (`bg-surface`, `text-muted`, `text-accent`…), don't hardcode hex values.

## Gotchas

- Entrypoint: `src/main.tsx` → `App.tsx` → sections in `src/components/sections/`, shared UI in `src/components/ui/`.
- `public/cv/Dmitriy_Dymovskiy_CV.pdf` is a **placeholder** — when replacing with the real CV, keep the exact filename/URL.
- SEO metadata is in `index.html`; `og:url`/`canonical`, `public/robots.txt` and `public/sitemap.xml` hold **TODO placeholders** for a not-yet-known production domain — don't "fix" them with fake URLs.
- Deployed on Vercel (SPA rewrite in `vercel.json`); no env vars required. An `.env.local` exists locally (gitignored) — never read or commit it.
- Runtime deps are intentionally minimal (react, react-dom, lucide-react, Inter font) — don't add dependencies without need.
