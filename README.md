# Praveen S — Cyber Security Portfolio

A cinematic, Netflix-style streaming portfolio secretly engineered as an ethical hacker's showcase. Built for **Praveen S** (`callerboom`), final-year Cyber Security student at **Paavai Engineering College, Namakkal**.

- **GitHub:** https://github.com/callerboom
- **LinkedIn:** https://www.linkedin.com/in/praveen-s-6128922b0

## Highlights

- **"Who's watching?" Hat Profiles** — Choose between **Red Hat** (`#E50914`), **Blue Hat** (`#2F80ED`), **Grey Hat** (`#9AA0A6`), and **White Hat** (`#F5F5F5`) to re-theme the entire interface and dynamically reorder projects, hackathons, awards, and certifications. Stored in `localStorage` with a **Skip** option for recruiters and a **Switch Profile** button in the navbar.
- **3D Interactive Hero** — React Three Fiber wireframe cyber-globe, network nodes, orbiting security rings, and faceted shield core that responds to mouse movement and scroll parallax (lazy-loaded, capped DPR, paused when off-screen, respects `prefers-reduced-motion`).
- **Live GitHub Sync** — Fetches public repositories directly from `https://api.github.com/users/callerboom/repos?per_page=100&sort=updated` with pagination, `sessionStorage` caching, rate-limit handling, and a bundled fallback snapshot (`src/data/repos.json`). Automatically excludes `praveen_git`.
- **Tasteful Hacker Layer** — Skippable terminal boot sequence (< 2.5s), low-opacity background code rain, hover glitch on display headings, 3D tilt cards, and a terminal-style contact form.
- **Full Credential & Award Vault** — 13 certifications/badges with modal inspection and verify links, 6 hackathon/award cards with optional Techfinix'26 photo gallery modal, Blackcoffer Campus Ambassador experience, and radial skill meters grouped by Hat color.

## Tech Stack

- **React 19 + Vite 6 + TypeScript**
- **Tailwind CSS**
- **React Three Fiber + Three.js + drei**
- **GSAP (ScrollTrigger) + Framer Motion**
- **Lucide Icons**

## Local Setup

```bash
npm install
npm run dev
```

On Windows PowerShell where script execution is restricted, use `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
```

## Customization Checklist

1. **Email Address** — Replace `YOUR_EMAIL_HERE@example.com` and set `emailIsPlaceholder: false` in `src/data/portfolio.ts`.
2. **Certificate Images** — Drop PNG/JPG/WebP scans into `public/certs/` using the exact filenames listed in `public/certs/README.txt`.
3. **Techfinix'26 Photos** — Drop photos into `public/gallery/` using the exact filenames listed in `public/gallery/README.txt`.
4. **Repository Overrides** — Edit `REPO_OVERRIDES` in `src/data/portfolio.ts` to customize display names, descriptions, or hat assignments for any GitHub repository.
5. **Credential ID Verification** — Double-check OCR-sensitive characters in `opswat-icip` (`Rrol7wlM3Q`) and `101-blockchains` (`xnr1tq9cuI`) against your original PDFs.

## Build

```bash
npm run build
npm run preview
```

## Deployment

### Option 1: Vercel (Recommended)

```bash
npx vercel
```

Or connect the GitHub repository in the Vercel dashboard:
- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

### Option 2: GitHub Pages

If deploying to a project site `https://callerboom.github.io/<repo-name>/`, set `VITE_BASE_PATH`:

```bash
# macOS / Linux
VITE_BASE_PATH=/<repo-name>/ npm run build

# Windows PowerShell
$env:VITE_BASE_PATH="/<repo-name>/"; npm.cmd run build
```

Then publish `dist/` using `gh-pages`:

```bash
npm install -D gh-pages
npx gh-pages -d dist
```

(For a user site `callerboom.github.io`, leave `VITE_BASE_PATH` unset or set it to `/`.)

## Ethical Notice

All tools, simulations, and projects showcased in this repository are strictly ethical, educational, and intended for defensive learning and authorized testing.
