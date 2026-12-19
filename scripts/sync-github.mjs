#!/usr/bin/env node
/**
 * GitHub → portfolio sync.
 *
 * Reads your public GitHub repositories and writes src/data/github-projects.json,
 * which src/data/projects.ts adds to the hand-written project list. Every count,
 * card, category page, search result and sitemap entry then includes them.
 *
 * Rules (configured in portfolio-sync.config.json):
 *  - A new public repo is added when one of its topics maps to a category.
 *  - A new top-level folder inside a container repo (e.g. applied-ai-ml-projects)
 *    is added under that container's category. Its README can override this with
 *    <!-- portfolio: computer-vision --> or hide it with <!-- portfolio: hide -->.
 *  - Repos/folders already described in projects.ts, archived repos, forks,
 *    anything with the hide topic and anything on the ignore list are skipped.
 *  - If GitHub can't be reached, the previous file is kept unchanged.
 *
 * Run:  node scripts/sync-github.mjs   (GITHUB_TOKEN is optional but avoids rate limits)
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cfg = JSON.parse(await readFile(path.join(root, "portfolio-sync.config.json"), "utf8"));
const OUT = path.join(root, "src/data/github-projects.json");
const owner = cfg.owner;
const headers = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-sync" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function gh(url, raw = false) {
  const res = await fetch(url.startsWith("http") ? url : `https://api.github.com${url}`, {
    headers: raw ? { ...headers, Accept: "application/vnd.github.raw" } : headers,
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return raw ? res.text() : res.json();
}

const lower = (s) => s.toLowerCase();
const ignored = (key) => cfg.ignore.some((i) => lower(key) === lower(i) || lower(key).includes(lower(i)) && !i.includes("/"));

/** Repos and folders already written up by hand in projects.ts. */
async function referenced() {
  const src = await readFile(path.join(root, "src/data/projects.ts"), "utf8");
  const vars = {
    GH: `https://github.com/${owner}`,
    APPLIED: `https://github.com/${owner}/applied-ai-ml-projects/tree/main`,
    TOOLKIT: `https://github.com/${owner}/supply-chain-optimization-toolkit/tree/main`,
  };
  const text = src.replace(/\$\{(GH|APPLIED|TOOLKIT)\}/g, (_, v) => vars[v]);
  const refs = new Set();
  const slugs = new Set([...src.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]));
  const re = new RegExp(`github\\.com/${owner}/([\\w.-]+)(?:/tree/[\\w.-]+/([\\w.-]+))?`, "gi");
  for (const m of text.matchAll(re)) {
    refs.add(lower(m[1]));
    if (m[2]) refs.add(lower(`${m[1]}/${m[2]}`));
  }
  return { refs, slugs };
}

function categorize(topics) {
  const hits = [];
  for (const [cat, words] of Object.entries(cfg.topicMap)) {
    if (topics.some((t) => words.includes(lower(t)))) hits.push(cat);
  }
  return hits;
}

function titleCase(name) {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b(ai|ml|llm|qa|api|vrp|rag|ui|cv|sql)\b/gi, (w) => w.toUpperCase())
    .replace(/\b[a-z]/g, (c) => c.toUpperCase());
}

/** Title (first H1) and first real paragraph of a README. */
function readmeSummary(md) {
  if (!md) return {};
  const lines = md.replace(/<!--[\s\S]*?-->/g, "").split(/\r?\n/);
  const h1 = lines.find((l) => /^#\s+/.test(l))?.replace(/^#\s+/, "").trim();
  let para = "";
  for (const l of lines) {
    const t = l.trim();
    if (!t) { if (para) break; continue; }
    if (/^(#|!\[|\[!\[|<|>|\||```|---|- |\* |\d+\. )/.test(t)) { if (para) break; continue; }
    para += (para ? " " : "") + t;
  }
  para = para.replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "").trim();
  if (para.length > 240) para = para.slice(0, 237).replace(/\s+\S*$/, "") + "…";
  return { title: h1?.replace(/[*_`]/g, ""), summary: para };
}

function directive(md) {
  const m = md?.match(/<!--\s*portfolio:\s*([\w\s,-]+?)\s*-->/i);
  return m ? m[1].split(/[\s,]+/).filter(Boolean).map(lower) : [];
}

const validCats = new Set(Object.keys(cfg.topicMap));

async function main() {
  const { refs, slugs } = await referenced();
  const repos = [];
  for (let page = 1; page < 10; page++) {
    const batch = await gh(`/users/${owner}/repos?per_page=100&page=${page}&type=owner`);
    repos.push(...batch);
    if (batch.length < 100) break;
  }

  const found = [];
  const add = (p) => {
    if (slugs.has(p.slug) || found.some((f) => f.slug === p.slug)) return;
    found.push(p);
  };

  for (const r of repos) {
    if (r.private || r.fork || r.archived) continue;
    const topics = r.topics ?? [];
    if (topics.includes(cfg.hideTopic) || ignored(r.name)) continue;

    // Container repo: look for new top-level folders.
    if (cfg.containers[r.name]) {
      const items = (await gh(`/repos/${owner}/${r.name}/contents/`)) ?? [];
      for (const it of items) {
        if (it.type !== "dir" || it.name.startsWith(".")) continue;
        const key = `${r.name}/${it.name}`;
        if (refs.has(lower(key)) || ignored(key) || ignored(it.name)) continue;
        const md = await gh(`/repos/${owner}/${r.name}/readme/${encodeURIComponent(it.name)}`, true).catch(() => null);
        const dir = directive(md);
        if (dir.includes("hide")) continue;
        const cats = dir.filter((d) => validCats.has(d));
        const [category, ...also] = cats.length ? cats : [cfg.containers[r.name]];
        const { title, summary } = readmeSummary(md);
        add({
          slug: lower(it.name),
          title: title || titleCase(it.name),
          short: summary || `${titleCase(it.name)}, part of the ${titleCase(r.name)} collection.`,
          category,
          also,
          repo: `${r.html_url}/tree/${r.default_branch}/${it.name}`,
          tech: [],
          updated: r.pushed_at,
        });
      }
      continue;
    }

    if (refs.has(lower(r.name))) continue;
    const cats = categorize(topics);
    if (!cats.length) {
      console.log(`  skipped ${r.name}: no category topic (add one, e.g. "machine-learning")`);
      continue;
    }
    const [category, ...also] = cats;
    const mapped = new Set(Object.values(cfg.topicMap).flat());
    add({
      slug: lower(r.name),
      title: titleCase(r.name),
      short: r.description || `${titleCase(r.name)} — source on GitHub.`,
      category,
      also,
      repo: r.html_url,
      demo: r.homepage || undefined,
      tech: [...new Set([r.language, ...topics.filter((t) => !mapped.has(t))].filter(Boolean))].slice(0, 10),
      updated: r.pushed_at,
    });
  }

  found.sort((a, b) => (b.updated ?? "").localeCompare(a.updated ?? ""));
  await writeFile(OUT, JSON.stringify(found, null, 2) + "\n");
  console.log(`GitHub sync: ${found.length} project(s) added from GitHub on top of the hand-written list.`);
  for (const f of found) console.log(`  + ${f.title}  [${[f.category, ...f.also].join(", ")}]`);
}

main().catch((err) => {
  console.warn(`GitHub sync failed, keeping the previous list: ${err.message}`);
});
