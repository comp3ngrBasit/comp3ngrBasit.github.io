# Deployment

The site is a static export (`output: "export"` in `next.config.ts`), so it runs on any static host.
Nothing is published until you do these steps.

## Before you deploy

1. Set your public address in **one** place, using either of these:
   - an environment variable `NEXT_PUBLIC_SITE_URL` (e.g. `https://abdulbasit.dev`), or
   - the fallback in `src/data/site.ts` (`url`).
   Canonical URLs, Open Graph tags, JSON-LD and `sitemap.xml` all use this value.
2. Run `npm run build` and check `npm start` locally.

## Option A — Vercel (recommended)

1. Push this folder to a GitHub repository, for example `comp3ngrBasit/portfolio`:
   ```bash
   git init
   git add .
   git commit -m "Portfolio"
   git branch -M main
   git remote add origin https://github.com/comp3ngrBasit/portfolio.git
   git push -u origin main
   ```
2. On https://vercel.com, choose **Add New → Project**, import the repository and keep the detected settings (Framework: Next.js; Vercel handles the static export automatically).
3. Under **Settings → Environment Variables**, add `NEXT_PUBLIC_SITE_URL` with your final address, then redeploy.
4. Custom domain: under **Settings → Domains**, add your domain and create the DNS records Vercel shows. SSL is issued automatically.

## Option B — GitHub Pages

1. In `next.config.ts`, add `basePath: "/<repository-name>"` if the site will live at `https://comp3ngrbasit.github.io/<repository-name>/` (not needed for a custom domain or a `comp3ngrbasit.github.io` repository).
2. Run `npm run build`, then publish the `out/` folder (for example with the `actions/deploy-pages` GitHub Action, uploading `out` as the artifact).
3. Set `NEXT_PUBLIC_SITE_URL` to the Pages address before building.

## After deploying: search visibility

1. **Google Search Console** (https://search.google.com/search-console): add the domain property, verify through DNS (or through the HTML tag method: add `verification: { google: "<code>" }` to `metadata` in `src/app/layout.tsx`), then submit `https://<your-domain>/sitemap.xml`.
2. **Bing Webmaster Tools**: import the site from Search Console.
3. **Analytics (optional)**: Vercel Analytics (enable it in the Vercel dashboard and add `@vercel/analytics`), or Plausible / Google Analytics with a script tag in `layout.tsx`.
4. Update LinkedIn, GitHub profile and CV links to point to the new domain. Links from those profiles help it get discovered.

Indexing takes days to weeks. Check progress in Search Console; nothing here guarantees rankings.

## Automatic project sync from GitHub

The site reads your public GitHub repositories every time it is built, so new
projects and the category counts update without editing any code.

**How it runs.** `.github/workflows/deploy.yml` builds and publishes the site to
GitHub Pages on every push to `main`, every 6 hours, and when you press
*Run workflow* in the repository's Actions tab.

**One-time setup after the first push.** In the portfolio repository, open
Settings → Pages and set *Source* to **GitHub Actions**. Naming the repository
`comp3ngrBasit.github.io` puts the site at https://comp3ngrbasit.github.io/;
any other name works too (the site is then served from `/<repo-name>/`).

**How a new project gets counted.**

| Where you post it | What to do |
| --- | --- |
| A new repository | Add a topic that names a category, e.g. `machine-learning`, `data-engineering`, `computer-vision`, `supply-chain`, `logistics`, `ai-automation`, `geospatial`, `web-development`, `qa`. The full list is in `portfolio-sync.config.json`. |
| A new folder in `applied-ai-ml-projects`, `supply-chain-optimization-toolkit` or `client-web-applications` | Nothing. It is added under that repo's default category (AI & ML, Supply Chain, Web). To choose another, put `<!-- portfolio: computer-vision -->` in the folder's README. |
| Something you don't want on the site | Add the topic `portfolio-hide`, or `<!-- portfolio: hide -->` in a folder README, or list it under `ignore` in `portfolio-sync.config.json`. |

Archived repos, forks and private repos are never added. The card text comes
from the repo description (or the folder README's first paragraph). Projects
already written up in `src/data/projects.ts` are never duplicated; to give an
auto-added project a full write-up with metrics and screenshots, add a record
there with the same repo link.

Run it locally with `npm run sync` (writes `src/data/github-projects.json`).
