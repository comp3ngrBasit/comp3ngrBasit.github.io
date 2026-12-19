import { ArrowUpRight } from "lucide-react";
import { asset } from "@/lib/base";
import { GithubIcon } from "./BrandIcons";
import Link from "next/link";
import { categoryById } from "@/data/categories";
import type { Project } from "@/data/types";
import { ChartArt } from "./ChartArt";
import { OriginChip, StatusChip } from "./ui";

export function ProjectCard({ p, size = "md", priority = false }: { p: Project; size?: "md" | "lg"; priority?: boolean }) {
  const cover = p.images?.[0];
  const metric = p.metrics?.[0];
  const cat = categoryById[p.category];
  return (
    <article data-tilt="4" className="panel panel-hover group relative flex h-full flex-col overflow-hidden">
      <div className={`relative overflow-hidden border-b border-[var(--glass-line)] bg-[var(--glass-1)] ${size === "lg" ? "aspect-[16/9]" : "aspect-[16/10]"}`}>
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={asset(cover.src)}
            alt={`${p.title}: ${cover.caption}`}
            width={cover.w}
            height={cover.h}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="h-full w-full object-cover object-top opacity-90 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center">
            <ChartArt seed={p.slug} category={p.category} metric={p.metrics?.find((m) => m.gauge !== undefined)} showValue={false} className="h-full w-full p-2" />
            <span className="absolute bottom-3 left-4 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-faint">{cat.eyebrow}</span>
          </div>
        )}
        {metric && (
          <div className="glass-3 absolute bottom-3 right-3 rounded-lg px-3 py-1.5 text-right">
            <p className="font-display text-xl font-bold leading-none text-accent">{metric.value}</p>
            <p className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">{metric.label}</p>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <StatusChip status={p.status} />
          <OriginChip origin={p.origin} />
        </div>
        <h3 className="t-3 mt-4">
          <Link href={`/projects/${p.slug}/`} className="after:absolute after:inset-0 hover:text-accent">
            {p.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-[0.92rem] text-muted">{p.short}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Main technologies">
          {p.tech.slice(0, 5).map((t) => (
            <li key={t} className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.66rem] text-muted">
              {t}
            </li>
          ))}
        </ul>
        <div className="relative z-10 mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink group-hover:text-accent">
            View details <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </span>
          {p.repo && (
            <a
              href={p.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[0.7rem] text-muted hover:text-accent"
              aria-label={`${p.title} on GitHub (opens in a new tab)`}
            >
              <GithubIcon className="h-3.5 w-3.5" /> GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
