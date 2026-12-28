# Project Context — Portfolio

> [!IMPORTANT]
> **Session Change Tracking (`CHANGE.md`)**:
> Always read `CHANGE.md` at the start of every session to review previous changes made to this repository.
> Before ending a session, record all changes made during the current session in `CHANGE.md`.

---

## 1. Overview

Personal developer portfolio for **Faiz Khan** (`AI & Backend Engineer`), built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **shadcn/ui** (`new-york` style). Styled with a **CRT phosphor-green terminal** aesthetic (`#030a05` background, `#33ff66` primary green, `#1f9e44` dim green, `#b9f5c9` readable body text, `#ffb000` amber for errors/`sudo`), using `VT323` for the hero terminal and `Geist Mono` elsewhere.

---

## 2. Tech Stack & Dependencies

- **Framework**: Next.js `^16.1.6` (App Router, Turbopack; `devIndicators: false`)
- **UI Library**: React `19.2.0`, `lucide-react`, Radix UI primitives via `components/ui/`
- **Styling**: Tailwind CSS `^4.1.9` (`@tailwindcss/postcss`), `tw-animate-css`, CSS variables and `.crt-terminal` / `.yt-lite-crt` styles in `app/globals.css`
- **Language & Types**: TypeScript `^5` (`strict: true`, `@/*` path alias mapped to `./*` in `tsconfig.json`)
- **Analytics**: `@vercel/analytics`
- **Canonical URL**: `https://portfolio-beryl-three-33.vercel.app`

### Added Dependencies
- `react-type-animation@3.2.0`: drives the terminal boot sequence (`whoami` → `neofetch` → `ls`).
- `fuse.js@7.5.0`: fuzzy matching for `Tab` completion and "did you mean…" suggestions across commands, folders, and project slugs.
- `usehooks-ts@3.1.1`: hydration-safe `useMediaQuery` and `useSessionStorage` hooks.
- `react-lite-youtube-embed@3.7.0`: lazy-loaded YouTube embed wrapper (`components/youtube-lite.tsx`) with `noCookie` and CRT-styled play button; no iframe loads until click.
- `react-intersection-observer@11.0.1`: installed for intersection observation (active-section nav highlighting currently uses native `IntersectionObserver` in `components/navbar.tsx`).
- `zzfx@1.4.0`: procedural 8-bit WebAudio sound synthesis for `components/terminal/game/sounds.ts` (off by default, lazy-loaded with the game chunk).
- **Rejected candidates**: `react-terminal@1.4.5` (lacks `fuse.js` Tab completion, `aria-live`, and dynamic `cd` prompt control), `react-console-emulator@5.0.2` (unmaintained since 2022), `@xterm/xterm@6.0.0` (canvas renderer unsuitable for clickable DOM output and accessibility), `vault66-crt-effect@3.1.2` (includes `vue` peer dependency), `crt-shader@1.0.1` & `postprocessing@6.39.6` (WebGL canvas rasterization breaks text selection, links, focus, and `aria-live`), `css-crt-library@1.0.0` (unmaintained since 2024), `kaplay@3001.0.19` (WebGL canvas rendered blank/broken inside the SVG-filtered CRT container), `phaser@4.2.1` & `pixi.js@8.23.0` & `excalibur@1.0.1` (bundle overkill; minimal Canvas 2D fixed-timestep loop used instead), `zzfxm` (unavailable on npm), `howler@2.2.4` (requires external audio files).

---

## 3. Section Structure & Navigation

1. `01.` Terminal (`#home`) — `components/hero.tsx` + `components/terminal/*`
2. `02. Experience` (`#experience`) — `components/experience.tsx` (`~/experience $ ls -la`)
3. `03. Tech Stack` (`#skills`) — `components/skills.tsx` (`~/skills $ ls -la`)
4. `04. Projects` (`#projects`) — `components/projects.tsx` (`~/projects $ ls -la`)
5. `05. Milestones` (`#milestones`) — `components/achievements.tsx` (`~/milestones $ git log --oneline`)
6. `06. Contact` (`#contact`) — `components/contact.tsx` (`~/contact $ ls -la`)

---

## 4. Project Structure

```text
Portfolio/
├── CHANGE.md                        # Session changelog (read at start, update at end)
├── project_context.md               # This file
├── app/
│   ├── globals.css                  # CRT green palette, .crt-terminal scanlines/vignette/flicker, .yt-lite-crt
│   ├── layout.tsx                   # RootLayout: Geist, Geist_Mono, VT323 fonts; metadataBase; Vercel Analytics
│   └── page.tsx                     # Home page assembling all 6 sections, Footer, and TourScroll
├── components/
│   ├── terminal/
│   │   ├── terminal.tsx             # Interactive CRT terminal UI, framed panels, history, Tab completion, mobile chips, lazy game mount
│   │   ├── crt-warp-filter.tsx      # Inline SVG radial barrel-distortion filter (#crt-warp)
│   │   ├── commands.ts              # Command registry, fuse.js indices, slugify, data.ts bindings
│   │   ├── boot-sequence.ts         # Boot commands, hint text, and sessionStorage key
│   │   └── game/
│   │       ├── space-shooter.tsx    # Lazy-loaded Canvas 2D retro space shooter component
│   │       ├── game-config.ts       # Wave scaling, scoring, palette constants, safe localStorage persistence
│   │       ├── sprites.ts           # Pixel-art bitmaps and Canvas 2D drawBitmap helper
│   │       ├── sounds.ts            # zzfx procedural 8-bit sound effects
│   │       ├── use-game-input.ts    # Keyboard and touch/pointer input hook
│   │       └── zzfx.d.ts            # TypeScript declarations for zzfx
│   ├── navbar.tsx                   # Fixed top nav with IntersectionObserver active highlight & resume.pdf ↓
│   ├── hero.tsx                     # Section 01 wrapper rendering name, title, and <Terminal />
│   ├── about.tsx                    # Unused legacy component kept on disk
│   ├── experience.tsx               # Section 02. Experience
│   ├── skills.tsx                   # Section 03. Tech Stack
│   ├── projects.tsx                 # Section 04. Projects
│   ├── project-card.tsx             # Project card using <YouTubeLite />
│   ├── youtube-lite.tsx             # Lazy-loaded YouTube embed wrapper (noCookie, click-to-load)
│   ├── achievements.tsx             # Section 05. Milestones (git log --oneline style)
│   ├── contact.tsx                  # Section 06. Contact
│   ├── footer.tsx                   # Copyright footer
│   ├── tour-scroll.tsx              # Floating auto-scroll tour with manual scroll interrupt
│   ├── theme-provider.tsx           # Theme provider wrapper
│   └── ui/                          # shadcn/ui Radix-based component primitives
├── lib/
│   ├── data.ts                      # Central data store (RESUME_URL, profile, experiences, projects, achievements)
│   └── utils.ts                     # Utility helpers (cn)
├── public/                          # Placeholder images/logos
├── next.config.mjs                  # devIndicators: false, ignoreBuildErrors, unoptimized images
├── tsconfig.json                    # TypeScript config
└── package.json                     # Dependencies and npm scripts
```
