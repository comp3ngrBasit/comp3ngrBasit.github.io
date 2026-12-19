# QA & Security Report — Abdul Basit Portfolio

**Build tested:** static export (`npm run build` → `out/`), served locally and driven with headless Chrome (Playwright), axe-core 4 and Lighthouse 12.
**Date:** 16 Dec 2026 (re-run after the experience and CV updates; all results unchanged)
**Result:** 26 of 26 executed checks pass after fixes. Every result below comes from a test that was actually run; anything not run is listed under "Not tested".

---

## 1. Results

| # | Test case | Expected | Actual | Result | Evidence |
|---|---|---|---|---|---|
| 1 | Production build | Builds with no type or lint errors | 61 static pages generated, 0 errors | PASS | `next build` output |
| 2 | Every page loads (dark) | 56 pages return 200, dark theme applied, 0 console errors or warnings | 56/56, 0 errors | PASS | browser_qa: page loop |
| 3 | Every page loads (light) | Same in light theme | 56/56, 0 errors | PASS | browser_qa: page loop |
| 4 | Internal links | Every internal `href` and `#anchor` resolves | 0 broken across 58 HTML files | PASS | static_qa crawler |
| 5 | GitHub links | Every repository URL exists | 8 repos + 27 folder paths verified in cloned repos; 13 upstream repos verified with `git ls-remote` | PASS (after fix) | repo_check |
| 6 | Unknown route | 404 page with navigation | HTTP 404, custom page, `noindex` | PASS | browser_qa |
| 7 | Theme: first visit | Follows the OS preference | dark → dark, light → light | PASS | emulated `prefers-color-scheme` |
| 8 | Theme toggle & persistence | Switches, persists across pages and reloads | `light` kept after navigation and reload | PASS | localStorage + `data-theme` |
| 9 | No theme flash | Theme set before first paint | Inline script runs in `<head>` before `<body>` | PASS | HTML inspection |
| 10 | Search (⌘K / Ctrl+K) | Finds results; Enter opens; empty state; Escape closes | "forecast" → 8 results → opened project page; empty state shown; closes | PASS | browser_qa |
| 11 | Project filters | Tech, status, keyword and clear work together | 33 → 23 (Python) → 1 (+In progress) → 33 (clear) → 5 ("YOLO") | PASS | browser_qa |
| 12 | Desktop mega menu | Opens with categories, Escape closes | Opens and closes | PASS | browser_qa |
| 13 | Mobile menu (390 px) | Opens, navigates | Navigated to /experience/ | PASS | browser_qa |
| 14 | Mobile layout | No horizontal scrolling at 390 px on any page | 0 of 56 pages overflow | PASS (after fix) | scrollWidth check |
| 15 | Reduced motion | No boot animation; still hero frame | Loader not rendered, animations disabled | PASS | emulated `prefers-reduced-motion` |
| 16 | Terminal loader | Once per session, then removed | Shown once, gone after ~1 s, not on next page | PASS | browser_qa |
| 17 | Downloads & assets | 5 CV PDFs, sitemap, robots, OG image, favicon return 200 | All 200 | PASS | HTTP requests |
| 18 | Sitemap | Lists every public page | 56 URLs = 56 pages | PASS | sitemap.xml |
| 19 | SEO metadata | Unique title + description, canonical, OG tags, 1 H1 per page, valid JSON-LD | All pages pass (see note on the home description) | PASS | static_qa |
| 20 | Images | Alt text, width/height, file exists | 0 issues | PASS | static_qa |
| 21 | Accessibility (dark) | axe WCAG 2.1 A/AA + best practice: 0 violations, all 56 pages | 0 violations | PASS (after fix) | axe_all |
| 22 | Accessibility (light) | Same | 0 violations | PASS (after fix) | axe_all |
| 23 | Layout shift | CLS < 0.1 | 0.002–0.003 | PASS | PerformanceObserver + Lighthouse |
| 24 | Lighthouse — home, mobile | Performance ≥ 90; A11y / BP / SEO 100 | 95–96 / 100 / 100 / 100 (LCP 2.3 s, TBT 100 ms) | PASS (after fix) | lh-home.json |
| 25 | Lighthouse — home, desktop | ≥ 90 across the board | 99 / 100 / 100 / 100 (LCP 0.6 s, TBT 0 ms) | PASS | lh-home-desk.json |
| 26 | Lighthouse — project page, mobile | ≥ 90 across the board | 94 / 100 / 100 / 100 | PASS (after fix) | lh-proj.json |

## 2. Defects found and fixed

| # | Defect | Severity | Fix | Retest |
|---|---|---|---|---|
| D1 | Heading classes `h-1/h-2/h-3` collided with Tailwind height utilities, so headings collapsed and overlapped text | High | Renamed the type scale to `t-hero/t-1/t-2/t-3` | Visual check: PASS |
| D2 | Scroll-reveal and counters did not re-run after client-side navigation | Medium | Observers re-run on every route change; content stays visible without JavaScript (`<noscript>` rule) | PASS |
| D3 | Horizontal overflow at 390 px on Contact, Experience and 4 track pages (long chips, e-mail, CV button) | Medium | Chips wrap, grid items may shrink, e-mail breaks, shorter button label | #14 PASS |
| D4 | 514 colour-contrast nodes failing WCAG AA in total (faint text, small red text, white on bright red, teal status text in light mode) | High | Contrast-checked text shades (`--accent-text`, `--hi-text`, darker `--faint` and light `--live`); primary buttons use the secondary red `#D90018` | #21, #22 PASS |
| D5 | Invalid `<dl>` structure; link names not matching visible text; heading-order skip | Medium | Restructured markup, added visually hidden labels and headings | #21, #22 PASS |
| D6 | Hero animation cost 380–530 ms of main-thread blocking on mobile | Medium | Starts after the page is idle, capped at 30 fps, still frame on phones and under reduced motion | #24 PASS |
| D7 | Touch targets for "Relevant for" track links under 24 px | Low | Stacked, padded links | #26 PASS |
| D8 | Upstream credit link `github.com/jacob-silva/awesome-supply-chain` no longer exists publicly | Low | Credit kept, dead link removed, note added | #5 PASS |
| D9 | Several meta descriptions over 165 characters; 404 page duplicated the home title | Low | Shortened; 404 has its own title and `noindex` | #19 PASS |

## 3. Security review

| Check | Result |
|---|---|
| Secrets in source or build | None. There is no backend, API key or environment secret; `.env*` is git-ignored |
| Third-party scripts | None. Fonts are self-hosted through Fontsource, so pages make no external requests |
| External links | All open with `rel="noopener noreferrer"` |
| User input | Only client-side search/filter text, never sent anywhere or rendered as HTML |
| JSON-LD | Serialised with `<` escaped, so injection through data is not possible |
| Private data | The LinkedOff record is `hidden`: no page, card, search entry or sitemap URL, and no private repository URL is stored |
| Contact form | Not built (by request). No form means no spam or injection surface; contact goes through direct links |
| npm audit | Reports advisories in development tooling only. The exported site ships static HTML/JS, not the Node server |

## 4. Not tested (limitations)

- **LinkedIn, Upwork and Fiverr links**: the build environment's network policy blocks these sites, so their status could not be fetched. The URLs match your GitHub profile README.
- **Real devices and Safari/iOS**: testing used Chromium at 390 px and 1366–1440 px. Check on your own phone before publishing.
- **Urban Mobility results**: its training pipeline needs the NYC/Chicago data downloads, which the build environment cannot reach. The page states that metrics are produced on a pipeline run and shows none.
- **Home meta description**: kept as the wording in your brief (230 characters); Google will truncate it at about 160.
