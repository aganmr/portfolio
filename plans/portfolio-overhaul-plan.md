# Portfolio Overhaul Plan

**Date:** 2026-12-20
**Status:** Draft — content scope pending owner input
**Direction:** Option A — rewrite in place on the existing React + TypeScript + Vite stack

## Goal

Turn the current single-page site (duplicated inline-styled mobile/desktop JSX, stale
content, broken links) into a clean, data-driven, responsive portfolio that:

- reads like a professional dev's site, not a first attempt
- is maintainable without deep web knowledge (content edits = one data file)
- keeps the existing GitHub Pages deployment working unchanged
- fixes all known bugs and stale content

## Out of scope

- Light theme (keep dark theme)
- i18n / localization
- CMS or backend
- Heavy animations (keep the restrained fade/pop/typewriter feel, cleaned up)
- Test suite (manual preview + deploy verification only)

## Current state (baseline)

- React 18 + TS + Vite 5 SPA, no router
- Deploy: `gh-pages -d dist` → `gh-pages` branch, `base: "/portfolio/"`,
  live at `aganmr.github.io/portfolio/`
- Sections: Landing → About → Skills → Experience → Footer (Education commented out)
- Full problem inventory: see analysis in session 2026-12-20 (duplicate
  mobile/desktop JSX, inline styles everywhere, `window.innerWidth` in 4 components,
  dead Bootstrap dependency, committed `sa` error-dump file, broken AWS ad-tracker
  links, "An nternational" typo, 2025-stale content, self-sabotaging skill
  percentages, no nav, no a11y labels, no SEO meta, empty CSS files)

## Open questions (block content work, not architecture)

1. Re-add the **Education** section (component already exists)?
2. Any **new projects** to feature since the current content (2025–2026)?
3. Keep the **toon illustrations** (toon1/toon2) and profile SVG, or new art?
4. Is "**6+ years of industry experience**" still the right number?
5. Skills: keep the four categories? Add anything current (e.g. Expo, USB/UART
   tooling, new languages)? Remove anything no longer relevant?
6. Skill presentation: replace fake **percentages** with level labels
   (Expert / Advanced / Working knowledge)? (recommended — yes)
7. Contact: keep email + GitHub + LinkedIn only?

## Technical plan

### 1. Housekeeping (no behavior change)

- Delete `sa` (accidental git-diff error dump committed to repo)
- Remove unused `bootstrap` dependency
- Delete empty `Landing.css`, `Toolbar.css`
- Remove dead commented-out code in `App.tsx` (scroll blob, old imports)
- Fix the two AWS links (currently Google ad-click tracking URLs):
  - Cognito → `https://aws.amazon.com/cognito/`
  - DynamoDB → `https://aws.amazon.com/dynamodb/`
- Fix "An nternational" → "An international"

### 2. Dependency upgrades (audit each with `npm view` before installing)

- React 18 → 19 (+ matching `@types/react`, `@types/react-dom`)
- Vite 5 → latest stable 7.x (+ `@vitejs/plugin-react` latest)
- TypeScript ~5.6 → latest 5.x
- Keep **npm** + `package-lock.json` (repo already committed to it; not an RN project)
- Keep `gh-pages` npm script for deploy (simplest; GitHub Actions
  `actions/deploy-pages` is a possible later swap, not now)

### 3. Architecture rewrite

**Single source of truth** — `src/data/content.ts` exporting typed content:

- `profile` (name, title, location, bio, socials, years-of-experience)
- `experience[]` (company, role, location, dates, bullets)
- `skillGroups[]` (name, duration, items: icon + name + level)
- `projects[]` (name, role, blurb, bullets, store/repo links, screenshot)

**Components** (`src/components/`):

- `Nav.tsx` — sticky top bar with anchor links to sections (replaces dead Toolbar;
  smooth-scroll, works on mobile)
- `Hero.tsx` (replaces Landing) — single layout, responsive via CSS
- `About.tsx`, `Skills.tsx`, `Experience.tsx`, `Footer.tsx`
- `Collapsible.tsx` — one shared accessible accordion:
  real `<button>`, `aria-expanded`, keyboard operable (replaces 5 duplicated
  `div onClick` implementations in Experience/Skills)
- `Section.tsx` — shared section wrapper (heading + spacing)

**Styling** — one `index.css` (or CSS modules), no inline layout styles:

- Responsive with CSS media queries + flexbox; **no `window.innerWidth` anywhere**
- Keep palette: bg `#1b1c2e`, card `#23253D`, accent `#FBA547`, green `#46C976`
- Skill bars: styled divs with CSS width (replace native `<progress>`)
- Typewriter: keep effect but make it robust (JS-driven or clip-path, not a
  hardcoded `width: 57%` keyframe)
- Breakpoint: one real mobile breakpoint (~768px), not the magic 461px

**Assets:** keep existing SVGs/PNGs in `src/assets/`; delete unused ones
(`mouse-*.svg`, `night.svg`, `cancel.svg`, `react.svg`, `about_pic.svg`, `api.svg`,
`google_play.svg`, `unreleased_*.svg` if no longer needed — verify each before deleting).

### 4. Accessibility

- All icon links: `aria-label` + `alt`
- Collapsibles: button semantics + `aria-expanded` (via `Collapsible.tsx`)
- Visible focus styles on links/buttons
- Semantic landmarks: `header`, `nav`, `main`, `section`, `footer`
- Color contrast check on body text (`hsl(0,0%,75%)` on `#1b1c2e` is ~OK; verify)

### 5. SEO / meta

- `<meta name="description">`
- Open Graph + Twitter card tags (title, description, image)
- Real favicon (replaces `vite.svg`)
- Keep title "Mark Rey Agan — Portfolio"

### 6. Content updates (once open questions answered)

- Update years/dates to 2026
- "Personal Interests for 2025" → current year or reword
- Skill percentages → level labels
- Re-enable Education if confirmed
- Add/refresh projects if confirmed

### 7. Verify + deploy

- `npm run build` clean (tsc + vite), `npm run lint` clean
- `npm run preview` — manual pass on desktop + mobile viewport
- `npm run deploy` → verify live at `aganmr.github.io/portfolio/`
- Check the two fixed AWS links and store badges on the live page

## Execution order

| Phase | Work | Deliverable |
|---|---|---|
| 0 | Answer open questions | content decisions locked |
| 1 | Housekeeping (above §1) | clean baseline commit |
| 2 | Dependency upgrades (above §2) | green build |
| 3 | Data extraction → `content.ts` | all content in one file |
| 4 | Component + CSS rewrite (above §3) | new site in dev |
| 5 | A11y + SEO (above §4–5) | polished site |
| 6 | Deploy + live verification (above §7) | live site |

Each phase = one commit (Conventional Commits).
