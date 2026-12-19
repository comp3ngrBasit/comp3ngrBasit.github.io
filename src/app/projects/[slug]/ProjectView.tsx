import { AlertTriangle, ArrowUpRight, GitBranch, Info } from "lucide-react";
import { asset } from "@/lib/base";
import Link from "next/link";
import { GithubIcon } from "@/components/BrandIcons";
import { Gauge } from "@/components/Gauge";
import { ChartArt } from "@/components/ChartArt";
import { Pipeline } from "@/components/Pipeline";
import { ProjectCard } from "@/components/ProjectCard";
import { Breadcrumbs, JsonLd, OriginChip, SectionLabel, StatusChip, VerifiedTick } from "@/components/ui";
import { categoryById } from "@/data/categories";
import { publicProjects } from "@/data/projects";
import { trackById } from "@/data/tracks";
import type { Project } from "@/data/types";
import { abs } from "@/lib/seo";

export function ProjectView({ p }: { p: Project }) {
  const cat = categoryById[p.category];
  const related = publicProjects
    .filter((o) => o.slug !== p.slug)
    .map((o) => {
      let s = 0;
      if (o.category === p.category) s += 3;
      if (o.also?.includes(p.category) || p.also?.includes(o.category)) s += 2;
      s += o.tech.filter((t) => p.tech.includes(t)).length;
      if (o.category === "learning-research") s -= 2;
      return { o, s };
    })
    .sort((a, b) => b.s - a.s)
    .slice(0, 3)
    .map((x) => x.o);
  const [cover, ...gallery] = p.images ?? [];
  const sections = [
    ["overview", "Overview"],
    ...(p.problem && p.solution ? [["problem", "Business problem"], ["solution", "Technical solution"]] : []),
    ...(p.pipeline.length ? [["architecture", "Architecture"]] : []),
    ...(p.models?.length ? [["models", "Models & algorithms"]] : []),
    ...(p.tech.length ? [["stack", "Technology stack"]] : []),
    ...(p.features.length ? [["features", "Key features"]] : []),
    ...(p.metrics?.length || p.metricsNote ? [["results", "Verified results"]] : []),
    ...(p.images?.length ? [["gallery", "Screenshots"]] : []),
    ...(p.limitations?.length ? [["limits", "Limitations"]] : []),
    ...(p.history?.length ? [["history", "Development history"]] : []),
  ];

  const num = (id: string) => String(sections.findIndex(([s]) => s === id) + 1).padStart(2, "0");

  return (
    <article className="pt-28">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
                { "@type": "ListItem", position: 2, name: "Projects", item: abs("/projects/") },
                { "@type": "ListItem", position: 3, name: cat.title, item: abs(`/projects/${cat.id}/`) },
                { "@type": "ListItem", position: 4, name: p.title, item: abs(`/projects/${p.slug}/`) },
              ],
            },
            {
              "@type": p.repo ? "SoftwareSourceCode" : "CreativeWork",
              name: p.title,
              description: p.short,
              url: abs(`/projects/${p.slug}/`),
              ...(p.repo ? { codeRepository: p.repo } : {}),
              keywords: p.tech.join(", "),
              author: { "@id": `${abs("/")}#person` },
              ...(p.images?.[0] ? { image: abs(p.images[0].src) } : {}),
              ...(p.credit?.url ? { isBasedOn: p.credit.url } : {}),
            },
          ],
        }}
      />

      {/* header */}
      <header className="container-x">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/projects/", label: "Projects" }, { href: `/projects/${cat.id}/`, label: cat.short }, { label: p.title.split(" — ")[0] }]} />
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <StatusChip status={p.status} />
              <OriginChip origin={p.origin} />
              <Link href={`/projects/${cat.id}/`} className="chip hover:border-accent hover:text-accent">{cat.title}</Link>
              {p.also?.map((a) => (
                <Link key={a} href={`/projects/${a}/`} className="chip hover:border-accent hover:text-accent">{categoryById[a].short}</Link>
              ))}
            </div>
            <h1 className="t-1 mt-6">{p.title}</h1>
            <p className="lead mt-6 max-w-3xl">{p.short}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {p.repo && (
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <GithubIcon /> View repository<span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  Live demo <ArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              )}
              <Link href={`/projects/${cat.id}/`} className="btn btn-ghost">More {cat.short}</Link>
            </div>
            {p.repoNote && (
              <p className="mt-5 flex max-w-2xl items-start gap-2 text-sm text-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-highlight" aria-hidden /> {p.repoNote}
              </p>
            )}
          </div>
          <aside className="lg:col-span-4">
            <dl data-tilt="2" className="glass-3 divide-y divide-[var(--glass-line)] text-sm">
              <Row k="Category" v={cat.title} />
              <Row k="Origin" v={p.origin} />
              <Row k="Status" v={p.status} />
              {p.credit && <Row k="Based on" v={p.credit.url ? <a href={p.credit.url} target="_blank" rel="noopener noreferrer" className="link-u text-ink">{p.credit.name}<span className="sr-only"> (opens in a new tab)</span></a> : p.credit.name} />}
              {p.credit?.license && <Row k="Licence" v={p.credit.license} />}
              {p.tracks.length > 0 && (
                <Row k="Relevant for" v={<span className="flex flex-col items-end gap-1">{p.tracks.map((t) => <Link key={t} href={`/tracks/${t}/`} className="inline-block py-1 hover:text-accent">{trackById[t].role}</Link>)}</span>} />
              )}
            </dl>
          </aside>
        </div>
      </header>

      {/* hero visual */}
      <div className="container-x mt-14">
        {cover ? (
          <figure className="glass-3 ticks overflow-hidden p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(cover.src)} alt={`${p.title}: ${cover.caption}`} width={cover.w} height={cover.h} className="max-h-[640px] w-full rounded-lg bg-white object-contain" fetchPriority="high" />
            <figcaption className="border-t border-line px-5 py-3 font-mono text-xs text-muted">FIG.01 — {cover.caption}</figcaption>
          </figure>
        ) : (
          <div className="glass-3 ticks relative grid aspect-[21/8] place-items-center overflow-hidden">
            <div className="glow-ring absolute inset-0" aria-hidden />
            <ChartArt seed={p.slug} category={p.category} metric={p.metrics?.find((m) => m.gauge !== undefined)} label={cat.eyebrow} className="relative h-full w-full max-w-3xl p-4" />
            <span className="absolute bottom-4 left-5 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-faint">Illustration · {cat.eyebrow}</span>
          </div>
        )}
      </div>

      {/* body */}
      <div className="container-x mt-16 grid gap-12 lg:grid-cols-12">
        <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24">
            <p className="label mb-4">On this page</p>
            <ol className="space-y-2 border-l border-line text-sm">
              {sections.map(([id, label], i) => (
                <li key={id}>
                  <a href={`#${id}`} className="-ml-px flex gap-3 border-l border-transparent pl-4 text-muted hover:border-accent hover:text-ink">
                    <span className="font-mono text-[0.68rem] text-faint">{String(i + 1).padStart(2, "0")}</span>
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="min-w-0 space-y-20 lg:col-span-9">
          <Block id="overview" n={num("overview")} title="Overview"><p className="lead">{p.overview}</p></Block>
          {p.problem && p.solution ? (<div className="grid gap-6 md:grid-cols-2">
            <Block id="problem" n={num("problem")} title="Business problem" boxed><p className="text-muted">{p.problem}</p></Block>
            <Block id="solution" n={num("solution")} title="Technical solution" boxed><p className="text-muted">{p.solution}</p></Block>
          </div>) : null}
          {p.pipeline.length ? (
            <Block id="architecture" n={num("architecture")} title="Architecture & data flow">
              <Pipeline steps={p.pipeline} />
            </Block>
          ) : null}
          {p.models?.length ? (
            <Block id="models" n={num("models")} title="Models & algorithms">
              <ul className="space-y-3">
                {p.models.map((m) => (
                  <li key={m} className="flex gap-3 text-muted"><GitBranch className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden />{m}</li>
                ))}
              </ul>
            </Block>
          ) : null}
          {p.tech.length ? (
          <Block id="stack" n={num("stack")} title="Technology stack">
            <ul className="flex flex-wrap gap-2">
              {p.tech.map((t) => <li key={t} className="glass-1 rounded-md px-3 py-1.5 font-mono text-xs">{t}</li>)}
            </ul>
          </Block>
          ) : null}
          {p.features.length ? (
          <Block id="features" n={num("features")} title="Key features">
            <ul className="grid gap-3 sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} data-tilt="3" className="panel flex gap-3 p-4 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </Block>
          ) : null}
          {(p.metrics?.length || p.metricsNote) && (
            <Block id="results" n={num("results")} title="Verified results">
              {p.metrics?.length ? (
                <>
                  <dl className="glass-grid elev-2 reveal grid grid-cols-2 rounded-xl md:grid-cols-3">
                    {p.metrics.map((m) => (
                      <div key={m.label} className="glass-cell p-5">
                        <dd className="font-display text-3xl font-semibold tracking-tight text-accent">
                          {m.gauge !== undefined ? <Gauge value={m.gauge} label={m.label} display={m.value} size={88} /> : m.value}
                        </dd>
                        <dt className="mt-2 text-sm">
                          {m.label}
                          {m.note && <span className="mt-1 block text-xs text-muted">{m.note}</span>}
                          <span className="mt-3 block"><VerifiedTick /></span>
                        </dt>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-3 font-mono text-[0.68rem] text-faint">Source: the project README in its repository.</p>
                </>
              ) : null}
              {p.metricsNote && (
                <p className="panel flex gap-3 p-5 text-sm text-muted"><Info className="mt-0.5 h-4 w-4 shrink-0 text-highlight" aria-hidden />{p.metricsNote}</p>
              )}
            </Block>
          )}
          {p.images?.length ? (
            <Block id="gallery" n={num("gallery")} title="Screenshots & figures">
              <div className="grid gap-5 md:grid-cols-2">
                {(gallery.length ? gallery : [cover]).map((im, i) => (
                  <figure key={im.src} className="panel overflow-hidden">
                    <a href={asset(im.src)} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size image: ${im.caption}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={asset(im.src)} alt={`${p.title}: ${im.caption}`} width={im.w} height={im.h} loading="lazy" decoding="async" className="aspect-[16/10] w-full bg-white object-contain" />
                    </a>
                    <figcaption className="border-t border-line px-4 py-2.5 font-mono text-[0.7rem] text-muted">FIG.{String(i + 2).padStart(2, "0")} — {im.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </Block>
          ) : null}
          {p.limitations?.length ? (
            <Block id="limits" n={num("limits")} title="Limitations & honest notes">
              <ul className="space-y-3">
                {p.limitations.map((l) => (
                  <li key={l} className="flex gap-3 text-sm text-muted"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />{l}</li>
                ))}
              </ul>
            </Block>
          ) : null}
          {p.history?.length ? (
            <Block id="history" n={num("history")} title="Development history">
              <ul className="space-y-3">
                {p.history.map((h) => (
                  <li key={h.url} className="panel flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="font-medium">{h.label}</p>
                      {h.note && <p className="mt-1 text-sm text-muted">{h.note}</p>}
                    </div>
                    <a href={h.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm shrink-0"><GithubIcon className="h-3.5 w-3.5" /> Snapshot<span className="sr-only"> (opens in a new tab)</span></a>
                  </li>
                ))}
              </ul>
            </Block>
          ) : null}
          {p.credit && (
            <aside className="rounded-xl border border-dashed border-line-strong p-5 text-sm text-muted">
              <span className="label mr-2">Credit</span>
              Built on {p.credit.url ? <a className="link-u text-ink" href={p.credit.url} target="_blank" rel="noopener noreferrer">{p.credit.name}<span className="sr-only"> (opens in a new tab)</span></a> : p.credit.name}
              {p.credit.license ? ` (${p.credit.license})` : ""}. {p.credit.note ?? "The repository README lists what was changed in this edition."}
            </aside>
          )}
        </div>
      </div>

      <section className="container-x mt-28" aria-labelledby="related">
        <SectionLabel>Related projects</SectionLabel>
        <h2 id="related" className="t-2 mt-4">Keep exploring</h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {related.map((o) => <li key={o.slug}><ProjectCard p={o} /></li>)}
        </ul>
      </section>
    </article>
  );
}

function Block({ id, n, title, children, boxed = false }: { id: string; n: string; title: string; children: React.ReactNode; boxed?: boolean }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`scroll-mt-24 ${boxed ? "panel p-6 sm:p-8" : ""}`}>
      <p className="label"><span className="text-accent">{n}</span> — {title}</p>
      <h2 id={`${id}-h`} className="sr-only">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 px-5 py-3.5">
      <dt className="label text-[0.62rem]">{k}</dt>
      <dd className="text-right">{v}</dd>
    </div>
  );
}
