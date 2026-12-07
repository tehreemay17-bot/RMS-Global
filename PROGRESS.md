# RMS website: progress and handover (2026-11-04)

Live site: https://rms-global-nine.vercel.app (domain rameenmediasolutions.com). Stack: Vite + React 19 + Motion. Deploys to Vercel automatically when `main` is pushed to https://github.com/tehreemay17-bot/RMS-Global.

## Where the work is saved

Everything below is on the branch **`speed-and-malkoo`**, NOT on `main`, so the live site is unchanged until you merge it.
To publish: review the branch, then merge it into `main` and push (Vercel redeploys in about a minute).

## What this branch contains

### 1. Malkoo Perfumes Launch (new block in the Events section)
- 19 event photos (no videos), resized to web size (3.4 MB total, lazy-loaded) in `public/media/malkoo/`.
- Added as the last event in `src/data/events.js` (`id: 'malkoo-launch'`, place Lahore, year 2026).
- Left out on purpose: 6 Malkoo product poster images (ads, not event photos) and 5 videos. Originals are in `C:\Users\bilal\Downloads\Malkoo`.
- To reorder or retitle: edit the `malkoo-launch` entry in `src/data/events.js`.

### 2. Speed fixes
Measured first: a Lighthouse mobile test of the live site scored 52/100 (first content 3.7s, main headline 4.5s, 740ms blocked). Time went mostly to style/layout recalculation and a 1.1s script task. Changes:
- Removed the 2-second "counting" preloader (`src/components/Preloader.*` deleted; `ready` is now always true in `src/App.jsx`). It only added waiting.
- Google Fonts now load without blocking the first paint (`index.html`).
- Hero video downloads only after the page finishes loading (poster shows first). The About background video downloads only when the section is about to scroll into view. (`Hero.jsx`, `About.jsx`)
- Artist photos are all lazy-loaded (`Artists.jsx`).
- Smooth-scroll (Lenis) is now OFF by default (it felt laggy and runs on every frame). Visitors can still switch it on in the scroll dock. (`src/hooks/useScrollPrefs.js`)
- Animations the browser had to repaint every frame were rewritten to GPU-friendly versions with the same look: the spinning gradient borders on the booking card and active artist card (now a rotating layer), the video play-button pulse, and the hero scroll hint. The pulsing glow on the active artist card was removed. The booking card's blur (invisible, since its background is solid) was removed.

### 3. Second pass (2026-11-04, later)
- **Malkoo event photos in the project portfolio**: 5 launch-night photos (performers, media wall, perfume display, cake crowd, hosts) were added to "Our Recent Projects" (now 12 items), and 1 to the Lahore pin on the map. A "Malkoo Perfumes Campaign" block with the 6 product ads was built and then removed on request (product pictures are not wanted in the portfolio); those poster files were deleted from the project, originals stay in `C:\Users\bilal\Downloads\Malkoo`. The 5 videos and the 44 MB `.MOV` are still left out (too heavy; say if you want one added).
- **All portfolio photos converted JPG to WebP** (max 1400 px wide): 16.0 MB down to 8.3 MB (about 48% less) with no visible change. The old `.jpg` files in `public/media` were removed; `hero-poster.jpg`, `og-image.jpg` and `logo.png` stay as they are (social previews need JPG/PNG). To add a photo, convert it to WebP and add it to the data file in `src/data/`.
- Gallery images now decode off the main thread (`decoding="async"`).
- The hero video is no longer downloaded on phones (640 px or narrower), Data Saver, or 2G/3G connections: they keep the poster image. Desktop on a normal connection is unchanged.
- Checked: lint passes, build passes, all 150 media paths in the data files exist, Malkoo blocks render in the preview.

### 4. Portfolio section moved up (2026-11-04)
- The old "Events" section is now **"01 — Our portfolio"**, the second section right after the hero (id `portfolio`). It cannot go third: Services and About are visually coupled (pinned Services, sticky About background).
- Page order: Hero, Portfolio, Services, About, Where we work, Artists, Brands, Book, Contact. Section numbers were renumbered (Services 02, About 03, Where we work 04). Nav, scroll dock and footer links now say "Portfolio"; the hero ghost button now reads "See our portfolio".
- Portfolio layout: headline "Work we've delivered.", a numbered project index (All work, 01 Malkoo Perfumes Launch, 02 Events and Coverages, 03 Our Recent Projects, 04 Behind the Scenes; swipeable row on phones), an at-a-glance strip (projects, photos, films, Est. 1994, all computed from the data), each project with a category label above its title and a "20 photos" style count, and a "Have a project in mind? Start a project" button at the end.
- To edit projects: `src/data/events.js` (order, `category`, title, blurb). Order in the file is the order on the page.
- Known overlap: 5 Malkoo launch photos appear in both "Malkoo Perfumes Launch" and "Our Recent Projects". The photo count counts each file once.

## Not finished: verify before merging

1. **Before/after speed test was interrupted.** The plan was to build the old and new versions side by side and run the same Lighthouse test three times each. Not done, so the speed gain is not yet measured.
2. **Look at it in a real browser** (dev server: `npm run dev`). Check: the rotating border on the booking card and the centered artist card, the video play badge in Events, hero video starts after load, About video starts when you scroll to it, nav still highlights sections, and the Malkoo block looks right.
3. If a visual change is unwanted, it is a small, separate edit in the files listed above.

## Setup notes (this computer)

- The project folder had been emptied; it was restored from GitHub with `git init` + `git fetch` + `git reset --hard origin/main`. `node_modules` was reinstalled with `npm ci`.
- Node is not on PATH in Git Bash: run `export PATH="/c/Program Files/nodejs:$PATH"` first.
- Commands: `npm run dev`, `npm run lint`, `npm run build`.
- Photos and videos are cached for 30 days (`vercel.json`). When replacing a media file, give the new one a new filename.
- Original large videos and raw photos are not in git (`source-media/` is ignored) and were lost with the emptied folder; the compressed web versions in `public/` are what the site uses.
- The stage group photo with raised fists (malkoo-01) was removed from the site on request (2026-11-07) and its file deleted.

### 5. Brands moved to second, Malkoo photos trimmed (2026-12-07)
- Brands ("Trusted by names you know.") is now the second section, right after the hero. Page order: Hero, Brands (01), Portfolio (02), Services (03), About (04), Where we work (05), Artists (06), Book (07), Contact (08). Nav, scroll dock, hero scroll hint and section numbers were updated. Services and About still sit together.
- Malkoo launch gallery cut from 19 to 5 photos (malkoo-03, 04, 09, 11, 14); the rest were removed from the site and from public/media/malkoo/ (also from Our Recent Projects and the Lahore map pin).
