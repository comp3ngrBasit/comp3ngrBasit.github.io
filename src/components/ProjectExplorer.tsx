"use client";

import Fuse from "fuse.js";
import { Search, X } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import type { Project } from "@/data/types";

/**
 * Search + filters over a list of projects. Cards are rendered on the server and passed in
 * keyed by slug, so the page is fully indexable and the filters only hide/show them.
 */
export function ProjectExplorer({ projects, cards }: { projects: Project[]; cards: Record<string, ReactNode> }) {
  const [q, setQ] = useState("");
  const [tech, setTech] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [origin, setOrigin] = useState<string | null>(null);

  const techs = useMemo(() => {
    const count: Record<string, number> = {};
    projects.forEach((p) => p.tech.forEach((t) => (count[t] = (count[t] ?? 0) + 1)));
    return Object.entries(count)
      .filter(([, n]) => n > 1 || projects.length < 6)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 16)
      .map(([t]) => t);
  }, [projects]);
  const statuses = useMemo(() => Array.from(new Set(projects.map((p) => p.status))), [projects]);
  const origins = useMemo(() => Array.from(new Set(projects.map((p) => p.origin))), [projects]);
  const fuse = useMemo(
    () => new Fuse(projects, { keys: [{ name: "title", weight: 3 }, { name: "tech", weight: 2 }, "short", "overview"], threshold: 0.34, ignoreLocation: true }),
    [projects],
  );

  const visible = useMemo(() => {
    let list = q.trim() ? fuse.search(q).map((r) => r.item) : projects;
    if (tech) list = list.filter((p) => p.tech.includes(tech));
    if (status) list = list.filter((p) => p.status === status);
    if (origin) list = list.filter((p) => p.origin === origin);
    return list;
  }, [q, tech, status, origin, fuse, projects]);

  const active = q || tech || status || origin;

  return (
    <div>
      <div className="panel p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search these projects</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" aria-hidden />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name, technology or keyword"
              className="h-11 w-full rounded-full border border-line bg-bg-2 pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-faint focus:border-accent"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <Select label="Status" value={status} options={statuses} onChange={setStatus} />
            <Select label="Origin" value={origin} options={origins} onChange={setOrigin} />
          </div>
        </div>
        {techs.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by technology">
            <span className="label mr-2 text-[0.62rem]">Tech</span>
            {techs.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={tech === t}
                onClick={() => setTech(tech === t ? null : t)}
                className={`rounded-full border px-2.5 py-1 font-mono text-[0.68rem] transition-colors ${
                  tech === t ? "border-accent-2 bg-accent-2 text-white" : "border-line text-muted hover:border-accent hover:text-ink"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between" aria-live="polite">
        <p className="font-mono text-xs text-muted">
          Showing <span className="text-ink">{visible.length}</span> of {projects.length}
        </p>
        {active && (
          <button
            type="button"
            onClick={() => {
              setQ("");
              setTech(null);
              setStatus(null);
              setOrigin(null);
            }}
            className="inline-flex items-center gap-1 font-mono text-xs text-accent"
          >
            <X className="h-3.5 w-3.5" aria-hidden /> Clear filters
          </button>
        )}
      </div>

      <ul className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((p) => (
          <li key={p.slug}>{cards[p.slug]}</li>
        ))}
      </ul>
      {visible.length === 0 && (
        <p className="panel mt-4 p-10 text-center text-muted">No projects match these filters.</p>
      )}
    </div>
  );
}

function Select({ label, value, options, onChange }: { label: string; value: string | null; options: string[]; onChange: (v: string | null) => void }) {
  return (
    <label className="relative">
      <span className="sr-only">{label}</span>
      <select
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value || null)}
        className="h-11 appearance-none rounded-full border border-line bg-bg-2 pl-4 pr-9 font-mono text-xs text-ink outline-none focus:border-accent"
      >
        <option value="">All {label.toLowerCase()}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <span aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[0.6rem] text-faint">▼</span>
    </label>
  );
}
