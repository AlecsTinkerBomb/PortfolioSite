# Site roadmap

Tracks the "make it more slick" list from the creative overview (Nov 26, 2026).
This file is not published (it's listed in `.assetsignore`).

## Done — Nov 26, 2026

- [x] **Previous-project link** at the end of every project page (changed from "next" at
      your request): a large card with the previous project's cover, name and semester.
      Clicking it grows the picture to full screen, which is how that page opens.
      Chimera → Civil Culinary → Fayetteville → Monte Ne; Monte Ne, the oldest, loops to
      Chimera as "Most recent project".
- [x] **Live caption on the carousel**: "04 / 04", the project name and type · semester sit
      above the front card and swap as the ring turns. The names moved off the cards
      themselves so they aren't shown twice (cards still waiting for images keep theirs).
- [x] **Side cards no longer mirror-image**: cards turned away from you flip so their pictures
      read the right way round, lightly shaded.
- [x] **Who you are, on the landing screen**: "Architecture Student / Fay Jones School ·
      University of Arkansas" top-left.
- [x] **About panel**: an About tab next to Contact grows into a panel with your photo, bio
      and links (replaces the old hidden About page).
- [x] **Link previews**: real page titles ("Alec Wright — Architecture Portfolio",
      "Chimera Co-Living Unit — Alec Wright"…), descriptions, and preview images on every
      page, including the bare site address. The gallery's preview image is
      `assets/og-image.jpg`, a 1200×630 crop of the Chimera model photo.
- [x] **Night-mode switch**: moon / sun button beside About. It eases between day and night
      and lasts for the visit (project pages follow it).
- [x] **Details row wraps** instead of running off the edge (was broken on phones for
      Civil Culinary; needed for Chimera's four details).
- [x] **Copy fixes**: "precident" → "precedent"; "Fayetteville art hall" capitalised;
      "Fayetteville, Arkansas"; "analysis'" → "analyses"; "in preparation for"; Civil
      Culinary's title said 2023 but its Duration says January – May 2026 (now matches);
      cover images described by project name instead of "Project One cover" etc.
- [x] **Found and fixed along the way**: the carousel was meant to enlarge the front card
      and shrink the others, but that animation never ran (and filled the browser console
      with warnings on every frame). It works now.
- [x] **Chimera Co-Living Unit** added as the 4th project and the landing card, with its
      page, cover, spread 1, and Isaac Davis credited as partner.

- [x] **Chimera model photos — test layout** under spread 1: renamed your 10 photos to
      `p4-model-*.jpg` (and removed `NW_Axon.jpg`, an exact copy of the cover). A full-width
      opener, then rows that keep each photo whole at one shared height, short captions,
      and click-to-enlarge with arrow-key browsing. Captions are placeholders.

- [x] **Chimera written description**: your text between the details row and spread 1.
      Story first — the opening line large, then Concept / Living Together / One Roof —
      then a divider and the reference lists (Project Parameters, Typology & Precedents,
      Materials). "Duplex" changed to "co-living" throughout; Concept's last two sentences
      cut because the precedents list says the same (466 → 430 words). The page's
      link-preview description uses your opening line.
- [x] **Chimera model photos reordered**: the cover as a full-width banner, then the frame
      half (left) and solid half (right) side by side.

- [x] **iPhone fixes**: the About / Contact panels fit the visible screen with the close
      button always in reach (and a tap outside closes them); the card glow no longer
      draws over the front card in Safari / iPhone browsers.

- [x] **Chimera cover recentered**: model centered at the same size (149px trimmed off the
      left, backdrop extended on the right); card, page, banner, preview image all updated.
- [x] **Bigger project cards**: 25% bigger on phones and on large screens (1080p and up).
      On laptop-height screens they grow only as far as fits between the caption and the
      ALEC WRIGHT PORTFOLIO title (your call: no overlaps), and the ring centres in that space.
- [x] **"In Progress" tag** on the Chimera card (was "Most Recent"). Set per project with
      `badge:` in `PROJECTS`; the gallery still lands on the project marked `recent: true`.

## Done — Nov 27, 2026

- [x] **New "Alec Wright Portfolio" title image** replaces the ASCII title, in the gallery's top-right
      corner (fades in with the gallery). Shown as drawn by day, inverted at night. Its full-size original is in
      `originals/transparent/` (the image script would flatten a transparent PNG onto white,
      so this one's web copy, `assets/alec-wright-portfolio.png`, is made by hand).
- [x] **Interactive grid background** in the gallery (the hanging city stays on underneath as
      a faint underlay, 15% — `CITY_UNDERLAY` in `portfolio.html`; on desktop it shrinks toward
      the top-left so the ball ends just left of the title — `CITY_TITLE_GAP`). The grid is
      the ASCII art's own character grid (19.2 × 32.2px cells in the image, scaled with the
      city and lined up with it), and the city sits in front of it: `assets/cityskyline2-clear.png`
      is a transparent copy of `cityskyline2.png` (made by hand, same look on the dark intro).
      Thin lines; eases
      slightly away from the cursor (or a finger). No wave on carousel turns (removed at your
      request). Settings are at the top of the GRID section in `portfolio.html`.
- [x] **Removed** the "Architecture Student / Fay Jones School…" line top-left.
- [x] **Archived** the AW DESIGN logo in the gallery's top-right corner (the file and its styles
      are kept; the comment where it was says how to bring it back).
- [x] **Chimera intro shortened** (option 1): the opening line, then Concept / Living Together /
      One Roof as one sentence each, side by side (stacked on phones). Your full paragraphs and
      the three fact lists are inside a "Project details +" toggle below them. About 60 words
      show before the first drawing (was ~430).
- [x] **City intro retired** (your call: too jarring). The page fades in straight onto the
      gallery and the ring spins in to Chimera (~1.8 s; a click, tap or key finishes it).
      The intro code is kept: `playIntro()` in `portfolio.html` — the comment in the start-up
      section says how to bring it back.
- [x] **Page-not-found screen** (`404.html`, switched on in `wrangler.toml`) with a way back.
- [x] **Full-screen viewer for every board and photo** on all project pages (`lightbox.css`,
      `lightbox.js`): tall boards fit the width and scroll; click to zoom to full
      resolution, drag to look around, arrows to step through.
- [x] **Readable small text**: light-grey labels and captions darkened to pass the
      accessibility contrast standard.
- [x] **Descriptions for all 15 boards** (for screen readers and Google Images; they also
      caption the viewer).
- [x] **Slim scrollbar** back on project pages.
- [x] **Home-screen icon** (`assets/apple-touch-icon.png`) for iPhones and bookmarks.

## Waiting on you — Cloudflare settings

- [ ] **Make www.awright.design work**: add a `www` DNS record and a redirect to
      awright.design (Cloudflare dashboard).
- [ ] **Always use HTTPS**: SSL/TLS → Edge Certificates → *Always Use HTTPS* (one toggle).
- [ ] **Visitor stats (optional)**: turn on Cloudflare Web Analytics for awright.design.

## Waiting on you — needs files

- [ ] **Magazine-style project pages** (biggest upgrade). The Chimera model photos are the
      first test of this. Next: export the separate drawings and renders from each board
      (plans, sections, renders, diagrams as their own images) so the boards get the same
      treatment.
- [ ] **Chimera model photo captions**: the three eye-level interior photos are captioned
      "Detail" (your call); the rest are still my descriptions of what each photo shows —
      replace any you want to reword.
- [ ] **CV in the About panel**: send a PDF of your CV and I'll add a "Download CV" link.
- [x] **Moving-walls video** on the Chimera page, under the base photos: your
      `Arduino Demo (1).mp4` (1920×1080, 12.6 s, 8.7 MB) as `assets/p4-model-arduino-demo.mp4`.
      Silent, loops, plays only while on screen, and doesn't download until you scroll near it.
      Under it, your mechanism write-up in a "Mechanism +" toggle (same style as Project details).
- [ ] **More model video (optional)**: a clip of the whole Chimera model could be the page's
      opening image and/or play on the front carousel card. Under 25 MB, MP4. It can be the Chimera page's opening image
      and/or play on the front carousel card.
- [ ] **More Chimera content**: any further spreads / parts. (The written description is
      in — see Done.)
- [ ] **Bigger Fayetteville cover**: it's only 1376px wide, so it looks soft full-screen on
      large screens. A wider export (3000px+) would fix it.

## Waiting on a decision

- [ ] **Civil Culinary *Center* or *School*?** The card, page title and link preview say
      Center; the "Final Work" heading and its paragraph say School.
- [ ] **Civil Culinary, which warehouse?** "Final Work" says the Porter *Produce* Warehouse;
      Part 2 says the Porter *Art* Warehouse. Fine if they're two different buildings.

## Notes

- Live site: https://awright.design (also reachable at alecportfolio.aleccwright2.workers.dev);
  deploys from GitHub on every push to master. Link-preview tags use awright.design.
- The working folder is `Box\Website Master Folder\VS Code Database`. The copy on the
  Desktop is an old clone (Aug 2026) — don't add files there.
- New images go in `originals/`, then run
  `powershell -ExecutionPolicy Bypass -File tools\optimize-images.ps1`.
- Adding a project: add it to `PROJECTS` in `portfolio.html` (move `recent: true` to it),
  copy a project page and set its `PROJECT_INDEX`, point its previous-project card at the
  project before it, and point Monte Ne's "Most recent project" card at the new one.
