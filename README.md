# Abdul Basit — Portfolio

A multi-page portfolio for an AI/ML Engineer, Data Engineer and AI Automation Engineer.
It is built with Next.js 15, React 19, TypeScript and Tailwind CSS 4, and exported as a fully static site.

- **61 static pages**: Home, All projects, 11 category pages, 33 project case studies, 6 career-track pages, Experience, Skills, About, Contact, 404
- **Two designed themes**: dark (black, red and blue-grey) and light (white, red and graphite). The choice persists, and the page never flashes the wrong theme on load.
- **One data source**: every card, count, filter, menu, search result and sitemap entry is generated from `src/data/`
- **SEO**: per-page titles, descriptions, canonical URLs, Open Graph and Twitter tags, `sitemap.xml`, `robots.txt`, and JSON-LD (Person, WebSite, BreadcrumbList, CollectionPage, SoftwareSourceCode)
- **No backend**: the contact page uses direct links (GitHub, email, LinkedIn, Upwork, Fiverr), and CVs are static PDF downloads

---

## 1. Run it on your computer

You need **Node.js 20 or newer** (22 LTS recommended): https://nodejs.org

```bash
npm install          # first time only
npm run dev          # development server with hot reload → http://localhost:3000
```

To test the production version exactly as it will be deployed:

```bash
npm run build        # builds the static site into ./out
npm start            # serves ./out → http://localhost:3000
```

On Windows you can run the same commands in PowerShell or Command Prompt inside this folder.

---

## 2. Where everything lives

```
src/
  data/                     ← edit these to change content
    site.ts                 name, email, links, site URL
    projects.ts             the project database (33 public + 1 hidden)
    categories.ts           11 project categories (title, intro, SEO text)
    tracks.ts               6 career-track pages and which CV each offers
    experience.ts           roles, work streams, achievements, education
    skills.ts               skill levels and technologies
    image-dims.json         image sizes (prevents layout shift)
  app/                      pages (App Router)
    page.tsx                home
    projects/page.tsx       all projects
    projects/[slug]/        category pages AND project case studies
    tracks/[track]/         career tracks
    experience/ skills/ about/ contact/
    sitemap.ts robots.ts    generated SEO files
    globals.css             design tokens for both themes
  components/               header, search, cards, hero visual, etc.
public/
  projects/<slug>/*.webp    project screenshots (taken from each repository)
  cv/Abdul-Basit-CV.pdf      the one CV offered on every track and on Contact
  og.png favicon.svg
```

---

## 3. Add or change a project

1. Open `src/data/projects.ts`.
2. Copy an existing record and change it. The fields:
   - `slug`: the URL (`/projects/<slug>/`). Use lowercase letters, numbers and hyphens, and make it unique.
   - `category`: the canonical category. `also`: other categories it should appear in.
   - `tracks`: which career-track pages list it.
   - `origin`: `Original`, `Client work`, `Extended open source`, `Study`, `University`, `Internship` or `Fellowship`.
   - `status`: `Active`, `In progress`, `Prototype`, `Showcase only`, `Archived` or `Completed`.
   - `featured`: a number shows it on the home page in that position.
   - `metrics`: only numbers that appear in the project's own README.
   - `credit`: required for extended open-source work.
3. Optional: put screenshots in `public/projects/<slug>/` as `.webp`, add their sizes to `src/data/image-dims.json`, and list them with `img(slug, "01.webp", "caption")`.
4. Run `npm run build`. Counts, menus, filters, search, related projects and the sitemap all update automatically.

**Hide a project without deleting it:** set `visibility: "hidden"`. LinkedOff is stored this way until a public case study is approved.

---

## 4. Change the colours

All colours are CSS variables at the top of `src/app/globals.css`, one block per theme:

| Token | Dark | Light | Used for |
|---|---|---|---|
| `--bg` / `--bg-2` | #050505 / #101216 | #FFFFFF / #F5F6F8 | page background |
| `--panel` | #191D25 | #FFFFFF | cards and panels |
| `--accent` / `--accent-2` | #FF202A / #D90018 | #E51B2A / #B51220 | the signal: CTAs, highlights, metrics |
| `--text` / `--muted` | #F2F3F5 / #9299A5 | #17191D / #606875 | text |
| `--tech` / `--highlight` | #52677F / #477FA8 | #52677F / #3B6F96 | technical visuals, depth |
| `--live` / `--glow` | #10B981 / #2DD4BF | #0F8A5F / #0F9F8E | "live system" layer: status, verified ticks, hologram rings, skill bars |

The theme follows the visitor's operating system on the first visit and is remembered after they switch.

---

## 5. Deploy

See **DEPLOYMENT.md**.
