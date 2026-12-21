# Warm Minimal Redesign Plan

**Date:** 2026-12-20
**Status:** Mock iterated through 2026-12-20 (hero, projects overview, about/education, skills, experience, projects all drafted + locked) — **do not build yet**; owner has more changes in mind
**Direction:** Re-skin the live site in the warm minimal (Swiss/editorial) style
superseding the current dark/light theme

## Goal

Replace the current card-based dark/light design with the warm minimal look
iterated in the mockup: light paper background, hairlines, generous whitespace,
one accent, a dotted hero field with the centered profile photo. Static page
first; all animation work happens in a separate post-deploy phase.

## Design reference

- **Mockup:** `plans/warm-minimal/mockup.html` — saved copy of the scratch
  mockup (`portfolio-draft/alt/minimal.html`, rendered via `cdp-shot.js`);
  reference for all dimensions, spacing, and copy below
- **Palette (light):** bg `#f4f5fb` (live light-theme background), ink `#221B12`,
  body gray `#6B6152`, faint `#9C917C`, hairline `#E0D6BF`, accent `#F26A21`
  (hover states only); CTA button `#f08c1e` (live light-theme button color)
- **Palette (dark):** bg `#1b1c2e` (live dark-theme background), ink
  `hsl(0,0%,95%)`, gray `hsl(0,0%,75%)`, faint `hsl(0,0%,55%)`, hairline
  `rgba(255,255,255,0.07)`, accent + CTA `#fba547` (CTA text `#1b1c2e`);
  dot texture + hero dot field flip to white (`rgba(255,255,255,0.05)` /
  `0.16`)
- **Theme toggle:** same pill switch as the live site (58×30 track, sliding
  knob, sun/moon icons), `localStorage` + pre-paint script; mockup default
  is light
- **Texture:** page-wide faint halftone dots — `radial-gradient(ink 4.5% 1px, transparent 1px)`, 14px grid
- **Type:** Inter 400/500/600, same font-loading approach the site already uses
  (Google Fonts `<link>`)
- **Rules:** no cards, no shadows, no gradients on type — 1px hairlines only.
  Section headers: 13px uppercase, letter-spaced, with numeric index (01–05)

## Layout spec (from mockup)

| Area | Spec |
|---|---|
| Top bar | name left / anchor nav right (About, Skills, Experience, Projects) + theme toggle pill, 1px bottom hairline, 26px vertical padding |
| Hero | kicker "PORTFOLIO · 2027"; h1 "Hi, I'm Mark" (72px, −0.035em tracking); two paragraphs (17px, 1.6 leading, 52ch); meta row with "—" separators (location · focus · open to work) |
| Hero CTA row | single 52ch row, 22px below the meta line (same gap as paragraph→meta): solid "Get in touch" (`#f08c1e`, white text, 8px radius, scale-on-hover) + ghost "View projects" (transparent, 1px hairline) on the left; LinkedIn + GitHub icons right-aligned to the column edge. Gmail icon dropped — "Get in touch" is the mailto link |
| Hero icons | 34px; LinkedIn = brand-color `linkedin.svg` asset (hairline circle), GitHub = inline ink octocat; hover scale 1.25 + soft drop-shadow (same behavior as the live site's `.socials`) |
| Hero right | 425×447 dot field (15px dot grid, 18% ink), margin `0 -8px -336px 0`; 320px circular photo centered in it; **field is frozen (owner-locked)** — h1 top sits just under the field's top edge, and the left column's bottom edge (CTA row) aligns with the field's bottom edge |
| Projects Overview (01) | new section before About; intro line under the header; two 72px-gapped columns "Before AI (generative/agentic)" / "With AI workflows"; each column = company/personal groups (uppercase labels, hairline under column headers only) — Before AI: Kurofune · 2025 — present / Kyocera · 2021 — 2025 / Spingine · 2018 — 2020 / Personal · 2024; With AI: Kurofune · 2025 — present / Personal · 2026 — present; items in a **row-by-row 2-col grid** (40px gap, left-aligned fill — NOT CSS multi-columns): name / role · platform · status / short note; no per-item hairlines, no links |
| About (02) | 2-col grid (1.4fr bio / 0.8fr Education); Education entries school / detail / year, hairline-divided |
| Skills (03) | 4 columns (Mobile, Embedded, Back-end, Tools); no years; level labels Familiar / Proficient / Expert |
| Experience (04) | 150px date column + role (h3) / company (gray line) / 2–4 bullets; rows hairline-divided |
| Projects (05) | 2-col card grid; uppercase group labels (Kurofune / Spingine / Personal) span both columns; 16 cards: 8:5 letterboxed screenshot (black bars via `object-fit: contain` on `#111`), title, purpose + tech desc (no role), store/GitHub links or status text |
| Footer | © 2027 + email, hairline top |
| Mobile (≤768px) | hero stacks: dot field + photo (300px field / 200px photo, centered) → kicker (centered) → h1 44px (centered) → paragraphs → meta (wraps) → CTA column (LinkedIn/GitHub icons **above** the two buttons, centered); nav = name + toggle + hamburger (4 links in a dropdown below the bar); Overview 1 col, 64px group gap, **intro hidden**; About 1 col; Skills 2 col; Experience 1 col (period above role); Projects 1 col; 24px side padding |

## Content changes (vs live `content.ts`)

- Kicker + footer year: 2026 → **2027**
- Hero: full name → **"Hi, I'm Mark"**
- Hero paragraph 1: *"Software engineer working on embedded firmware and mobile
  applications — 7 years of delivering hardware-adjacent software before
  generative/agentic AI existed, from Linux kernel drivers to cross-platform
  production React Native apps."*
- Hero paragraph 2: *"Now I pair that experience with AI to fast-track my work —
  running exclusively local models only, so my code and data stay private by
  design. No subscriptions, no token limits."*
- Hero meta row: Consolacion, Cebu, PH · Firmware · Mobile · UI/UX · Open to work
- All other sections (projects overview, about, skills, experience, projects): rewritten — see "Section content (locked)" below

## Section content (locked in mockup, 2026-12-20)

### Projects Overview (01)

Intro (two lines under the section header):
*"All apps listed below are publicly released, except for private or unreleased ones still in development."* /
*"Full context for the work projects are shown in Projects ↓"* (anchor to `#projects`)

**Before AI (generative/agentic):**
- KUROFUNE · 2025 — present: KUROFUNE Passport (Lead Dev · Android + iOS — For foreigners in Japan), KUROFUNE Sports (same meta)
- KYOCERA · 2021 — 2025: Printer Firmware (Team Lead · Linux kernel & bootloader drivers — Proprietary — not public; full-width, no links)
- SPINGINE · 2018 — 2020: Xeleqt Mobility Manager (Lead Dev · Android · In-house — GPS fleet & asset tracking), GPS Tracker Configurator (Solo Dev · Android · In-house — WiFi setup tool for GPS trackers), High-Precision Indoor Tracker (Solo Dev · Android · Proof of concept — UWB indoor positioning)
- PERSONAL: Steam Input Disabler (Solo Dev · Desktop App — Disables Steam input for non-Steam games), EZ Downloader (Solo Dev · Desktop App — Multi-threaded game file downloader)

**With AI workflows:**
- KUROFUNE · 2025 — present: KUROFUNE Work (Lead Dev · Android + iOS — For foreigners in Japan)
- PERSONAL · 2025 — present (row-by-row order): Git Account Switcher (Solo Dev · Desktop App — One-click git identity + token switching for agents and scripts), Vendo-WiFi (Solo Dev · ESP32 Firmware · In development — WiFi vendo — timed internet access via GCash), Video Upscaler & Recovery (Solo Dev · Desktop App — Local AI video upscaling + ransomware-encrypted video recovery), Smart Water Meter (Solo Dev · ESP32 Firmware · In development — Battery-powered water meter — local only, no cloud), OpenCode Companion (Solo Dev · Android — Companion app for opencode remote sessions), ReelFeed (Solo Dev · Android · In development — Fishing social & reels app), Qwen Image App (Solo Dev · Desktop App — Local AI image generation / editing with Qwen-Image-2.1), Spoolish (Solo Dev · Android · In development — 3D print cost calculator — local only), Fuelectric: Fuel & Charge (Solo Dev · Android — Private fuel & EV charging logbook)

### About (02)

Bio: unchanged (two paragraphs). Right column = **Education** (replaces old Focus list):
- Cebu Institute of Technology - University — Bachelor of Science in Computer Engineering — 2017
- Punta National High School — Punta, Dipolog City — 2012

### Skills (03)

- Mobile: React Native (Expert), JavaScript (Proficient), TypeScript (Proficient), Adobe XD (Familiar)
- Embedded: C Programming (Proficient), Bash Scripting (Familiar), C++ Programming (Familiar), Python Programming (Familiar)
- Back-end: Node.js (Proficient), Supabase (Proficient), Amazon Web Services (Familiar), Google Cloud Platform (Familiar)
- Tools: JIRA (Proficient), Confluence (Proficient), Perforce (Proficient), GitHub (Proficient)

### Experience (04)

- 2025 — Present | Mobile App Developer | KUROFUNE Inc.
  - Lead dev of Passport, Sports & Work — apps for foreigners in Japan
  - Full-stack: React Native (Android + iOS) with Supabase backend
- 2021 — 2025 | Embedded Systems Software Engineer | KYOCERA Document Solutions Development PH
  - LinuxOS team lead for new printer development — low & high-end multifunction printer firmware
  - Board bring-up for new printer models
  - Drivers: AMC, RTC, GPIO, NAND, MMC (SD card), TPM, IPsec, Ethernet & WLAN
- 2018 — 2020 | Mobile App Developer | Spingine Corporation
  - Lead dev of Xeleqt Mobility Manager — asset tracking & fleet management app
  - Full-stack: React Native (Android + iOS) with AWS back-end and Google Maps

### Projects (05)

16 cards (Kyocera Printer Firmware excluded — proprietary), group labels Kurofune / Spingine / Personal. Descriptions = purpose + tech only (no role). Shots = 8:5 letterboxed; real screenshots only for Xeleqt / Configurator / Indoor Tracker / Steam Input Disabler, dummy placeholder for the rest (TBD). Links:

- KUROFUNE Passport — Play `com.kurofune_ssw` / App Store `id6473308866`
- KUROFUNE Work — Play `com.eassist.kurofunenew` / App Store `id1637786692`
- KUROFUNE Sports — Play `com.kurofunesport` / App Store `id6757452388`
- Xeleqt Mobility Manager — Play `com.spingine.xeleqt.tracker` / App Store `id6477284741`
- GPS Tracker Configurator — "In-house"
- High-Precision Indoor Tracker — "Proof of concept"
- Git Account Switcher — `github.com/aganmr/git-account-switcher`
- Video Upscaler & Recovery — `github.com/aganmr/video-upscale-and-recovery`
- OpenCode Companion — `github.com/aganmr/opencode-companion` (not on Play Store)
- Qwen Image App — `github.com/aganmr/qwen-image-app`
- Steam Input Disabler — `github.com/markurei/steam-input-disabler` + YouTube `RpT9S-KXoWw`
- EZ Downloader — `github.com/markurei/ez-downloader`
- Fuelectric: Fuel & Charge — Play `com.aganmr.fuelchargetracker`
- Vendo-WiFi / Smart Water Meter / ReelFeed / Spoolish — "In development"

## Open questions (block build, ask owner)

1. **Theme:** ✅ decided — keep the live site's light/dark toggle; dark uses
   the current `#1b1c2e` background (see palette above)
2. **Typewriter:** ✅ deferred — all animations (incl. typewriter) are for the
   post-deploy phase, to be discussed there
3. **Mobile hero:** ✅ decided — photo + dot field above the text (300px field
   / 200px photo, centered); kicker + h1 centered; icons above buttons, centered
4. **Nav:** ✅ decided — keep the 4 anchor links, no Overview/Contact links;
   hamburger dropdown on mobile

## Technical plan

- **Stack unchanged:** React 19 + TS + Vite, npm, `gh-pages -d dist`,
  `base: "/portfolio/"` — deploy pipeline untouched
- **`content.ts`:** add new hero copy fields (heading, para1, para2, meta row),
  bump year/experience numbers; keep as single source of truth
- **Components:**
  - `Hero.tsx` — rewritten (kicker, heading, paragraphs, meta, CTA row with
    buttons + LinkedIn/GitHub icons, dot field + photo)
  - `Nav.tsx`, `About.tsx`, `Skills.tsx`, `Experience.tsx`, `Projects`,
    `Footer.tsx` — re-skinned to hairline style (structure mostly intact)
  - `Collapsible.tsx` — keep (used where collapsibles remain)
  - Education — stays wired but hidden (owner decides later)
- **Styling:** single `index.css` — warm palette as CSS vars, page-wide dot
  texture on `body`, one ~768px breakpoint; no inline layout styles
- **Assets:** `profile.svg` (circular crop only — privacy rule, full photo must
  never enter the repo); `linkedin.svg` reused for the hero CTA icon; project
  screenshots unchanged
- **A11y/SEO:** keep existing meta/OG tags; re-verify contrast of warm grays on
  cream; keep visible focus styles + semantic landmarks
- **Theme machinery:** keep the live site's light/dark toggle — `data-theme` on
  `<html>`, pre-paint script, `localStorage` persistence; dark palette per
  §Design

## Phases (static page first — no new animations in this scope)

| Phase | Work | Deliverable |
|---|---|---|
| 0 | Answer open questions (§ above) | decisions locked |
| 1 | Content updates in `content.ts` | copy in place |
| 2 | Design system in `index.css` (vars, texture, type, hairlines) | base look |
| 3 | Component re-skin (Hero → sections → footer) | new site in dev |
| 4 | Mobile pass (~768px): hero stack, 4→2→1 col skills, 1-col projects | responsive |
| 5 | A11y + SEO + contrast check; `build` + `lint` clean | polished static site |
| 6 | Deploy + live verification (desktop + phone) | **static site live** |

Each phase = one commit (Conventional Commits).

## Post-deploy phase: animation options (all deferred, pick after static is live)

Scope: hero dot field first; possible soft section reveals + heading typewriter
later. Hard rules for any option: honor `prefers-reduced-motion` (disable),
keep it hero-only, verify battery/FPS on a real phone before keeping it.

| Option | How | Pros | Cons | Est. effort |
|---|---|---|---|---|
| **1 — Traveling shimmer** | second, brighter dot layer over the field; slow diagonal `background-position` drift loop (~12–20s) | pure CSS, zero extra nodes, subtle sheen | a sweep, not a per-dot pulse | ~30 lines CSS |
| **2 — Per-dot ripple** | field becomes a grid of ~850 dot elements; opacity/scale keyframes; delay staggered by position — **2a** diagonal wave `delay=(row+col)×~60ms`, **2b** radial pulse `delay=distance-from-photo×~40ms` (ripples outward from the photo) | true wave feel; GPU-composited; 2b matches the centered photo | ~850 nodes; continuous animation → battery; needs reduced-motion guard | ~150–250 lines |
| **3 — Canvas** | single `<canvas>` for the field; per-frame draw with easing/speed control, optional pointer interaction | smoothest, cheapest per-frame, most flexible | most code; JS-driven; a11y story is manual | ~200 lines TS |
| **4 — Typewriter heading** | h1 types out on load (per-character reveal + caret), static once done | playful, echoes the live site's vibe | brief layout shift while typing; needs reduced-motion guard; hero-only | ~40–60 lines |

Decision: owner picks (or combines, e.g. 2b primary + option 1 as a lightweight
fallback) after the static page is deployed.

## Out of scope

- New sections, CMS, i18n
- Any animation (post-deploy phase only)
- Git-history rewrite (full photo still in pre-`d3915c2` history — separate
  decision, unchanged by this work)
