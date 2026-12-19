import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Gauge } from "@/components/Gauge";
import { HeroGlobe } from "@/components/HeroGlobe";
import { ProjectCard } from "@/components/ProjectCard";
import { Counter } from "@/components/Reveal";
import { ArrowLink, Coords, SectionLabel, VerifiedTick } from "@/components/ui";
import { categories } from "@/data/categories";
import { achievements, roles } from "@/data/experience";
import { featuredProjects, projectBySlug, projectsInCategory, publicProjects } from "@/data/projects";
import { site } from "@/data/site";
import { tracks } from "@/data/tracks";

const domains = [
  { k: "01", title: "AI & Machine Learning", text: "Vision, sequence and gradient-boosted models with time-aware validation and explainability.", href: "/projects/ai-machine-learning/" },
  { k: "02", title: "Data Engineering", text: "Azure, dbt, DuckDB, Airflow and PostGIS pipelines with tests, lineage and validation.", href: "/projects/data-engineering/" },
  { k: "03", title: "AI Automation & Agents", text: "RAG copilots, n8n approval flows, MCP integrations and agent skills with human escalation.", href: "/projects/ai-automation/" },
  { k: "04", title: "Supply Chain Intelligence", text: "Forecast-to-decision systems: inventory, suppliers, routing and network design.", href: "/projects/supply-chain/" },
];

const signal = [
  { slug: "scip-supply-chain-intelligence", i: 0 },
  { slug: "mma-fight-intelligence", i: 1 },
  { slug: "energy-grid-intelligence", i: 0 },
  { slug: "supply-chain-planning-toolkit", i: 2 },
];

export default function Home() {
  const [first, ...rest] = featuredProjects;
  const huawei = roles[0];
  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-16" aria-labelledby="hero-title">
        <div className="grid-bg grid-drift absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_60%_50%,black_30%,transparent_75%)]" aria-hidden />
        <div className="absolute inset-0 -z-10 opacity-60 md:opacity-100" aria-hidden>
          <HeroGlobe />
        </div>
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-bg via-bg/80 to-transparent md:via-bg/40" aria-hidden />

        {/* floating technical annotations (real, verified values) */}
        <div className="pointer-events-none absolute inset-0 -z-10 hidden md:block" aria-hidden>
          <div className="glass-3 float-a absolute right-[4%] top-[16%] rounded-md px-3 py-2 [transform:perspective(800px)_rotateY(-14deg)]">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">Stockout model</p>
            <p className="font-display text-sm"><span className="text-accent">ROC-AUC 0.955</span> · LightGBM</p>
          </div>
          <div className="glass-3 float-b absolute bottom-[12%] right-[40%] hidden 2xl:block rounded-md px-3 py-2 [transform:perspective(800px)_rotateY(10deg)]">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">Grid forecast · 24 h</p>
            <p className="font-display text-sm"><span className="text-accent">WAPE 1.90%</span> · XGBoost</p>
          </div>
          <div className="glass-3 float-c absolute bottom-[10%] right-[4%] rounded-md px-3 py-2 [transform:perspective(800px)_rotateY(-10deg)]">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">Next-punch · Transformer</p>
            <p className="font-display text-sm"><span className="text-accent">92.2%</span> top-3</p>
          </div>
          <Coords className="absolute right-[4%] top-[11%]">LAT 33.6844 N · LON 73.0479 E</Coords>
          <Coords className="absolute bottom-[6%] left-[52%]">SYS.STATUS // ONLINE</Coords>
        </div>

        <div className="container-x py-20">
          <div className="max-w-3xl">
            <p className="chip chip-live">
              <span className="dot dot-pulse" aria-hidden /> {site.availability}
            </p>
            <h1 id="hero-title" className="t-hero mt-8">
              Engineering intelligence.
              <br />
              <span className="text-accent">Automating</span> the future.
            </h1>
            <p className="mt-6 font-mono text-[0.78rem] uppercase tracking-[0.22em] text-muted">
              AI/ML Engineer <span className="text-accent">|</span> Data Engineer <span className="text-accent">|</span> AI Automation Engineer
            </p>
            <p className="lead mt-6 max-w-xl">
              I engineer intelligent systems, build scalable data solutions, and develop AI-powered automation that transforms complex operational challenges into measurable business outcomes.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/projects/" className="btn btn-primary">
                Explore my work <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/contact/" className="btn btn-ghost">
                Let&apos;s connect
              </Link>
            </div>
            <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-line pt-6">
              <div>
                <dt className="label text-[0.6rem]">Projects</dt>
                <dd className="font-display text-2xl font-semibold">{publicProjects.length}</dd>
              </div>
              <div>
                <dt className="label text-[0.6rem]">Domains</dt>
                <dd className="font-display text-2xl font-semibold">{categories.length - 1}</dd>
              </div>
              <div>
                <dt className="label text-[0.6rem]">At Huawei since</dt>
                <dd className="font-display text-2xl font-semibold">2024</dd>
              </div>
            </dl>
          </div>
        </div>
        <a href="#capabilities" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-faint hover:text-accent md:flex">
          Scroll <ArrowDown className="h-3 w-3" aria-hidden />
        </a>
      </section>

      {/* ───────── CAPABILITY STRIP ───────── */}
      <section id="capabilities" className="container-x scroll-mt-24 pt-24" aria-labelledby="cap-title">
        <SectionLabel index="01">Capabilities</SectionLabel>
        <h2 id="cap-title" className="t-2 mt-5 max-w-3xl">Four disciplines, one engineering standard: verified results, honest baselines, shipped systems.</h2>
        <div className="glass-grid mt-12 grid rounded-2xl sm:grid-cols-2 lg:grid-cols-4">
          {domains.map((d) => (
            <Link key={d.k} href={d.href} className="reveal glass-cell group relative p-7">
              <span className="font-mono text-xs text-accent">{d.k}</span>
              <h3 className="t-3 mt-8 group-hover:text-accent">{d.title}</h3>
              <p className="mt-3 text-sm text-muted">{d.text}</p>
              <ArrowUpRight className="absolute right-6 top-6 h-4 w-4 text-faint transition-colors group-hover:text-accent" aria-hidden />
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── FEATURED ───────── */}
      <section className="container-x pt-32" aria-labelledby="feat-title">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel index="02">Selected work</SectionLabel>
            <h2 id="feat-title" className="t-1 mt-5">Flagship systems</h2>
          </div>
          <ArrowLink href="/projects/">All {publicProjects.length} projects</ArrowLink>
        </div>

        {first && (
          <article data-tilt="1.5" className="reveal glass-3 ticks mt-12 grid overflow-hidden lg:grid-cols-12">
            <div className="relative p-7 sm:p-10 lg:col-span-7">
              <div className="flex flex-wrap gap-2">
                <span className="chip chip-accent">Flagship</span>
                <span className="chip chip-live"><span className="dot dot-pulse" aria-hidden />{first.status}</span>
                <span className="chip chip-tech">{first.origin}</span>
              </div>
              <h3 className="t-2 mt-6">
                <Link href={`/projects/${first.slug}/`} className="hover:text-accent">{first.title}</Link>
              </h3>
              <p className="lead mt-4 max-w-xl">{first.short}</p>
              <ul className="mt-6 flex flex-wrap gap-1.5">
                {first.tech.slice(0, 9).map((t) => (
                  <li key={t} className="rounded border border-line bg-bg/60 px-2 py-0.5 font-mono text-[0.7rem] text-muted">{t}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/projects/${first.slug}/`} className="btn btn-primary btn-sm">Read case study</Link>
                {first.repo && (
                  <a href={first.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">GitHub<span className="sr-only"> (opens in a new tab)</span></a>
                )}
              </div>
            </div>
            <dl className="cell-lines grid grid-cols-2 border-t border-[var(--glass-line)] lg:col-span-5 lg:border-l lg:border-t-0">
              {first.metrics?.slice(0, 4).map((m) => (
                <div key={m.label} className="glass-cell flex flex-col justify-between gap-3 p-6">
                  <dt className="label text-[0.6rem]">{m.label}</dt>
                  <dd>
                    {m.gauge !== undefined ? (
                      <Gauge value={m.gauge} label={m.label} display={m.value} size={92} />
                    ) : (
                      <p className="font-display text-4xl font-semibold tracking-tight text-accent">{m.value}</p>
                    )}
                    {m.note && <span className="mt-1 block text-xs text-muted">{m.note}</span>}
                    <span className="mt-3 block"><VerifiedTick /></span>
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        )}

        <ul className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {rest.map((p, i) => (
            <li key={p.slug} className="reveal" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
              <ProjectCard p={p} />
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── METRICS ───────── */}
      <section className="relative mt-32 border-y border-[var(--glass-line)] bg-[var(--glass-1)] backdrop-blur-md" aria-labelledby="metrics-title">
        <div className="container-x py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionLabel index="03">Performance metrics</SectionLabel>
              <h2 id="metrics-title" className="t-2 mt-5">Numbers you can check.</h2>
              <p className="mt-4 text-muted">
                Project results come straight from each repository&apos;s README and held-out evaluation. Personal achievements come from my CV and Huawei work. The two are kept apart.
              </p>
            </div>
            <div className="lg:col-span-8">
              <p className="label mb-4">Personal · Huawei & career</p>
              <dl className="glass-grid elev-2 grid grid-cols-2 rounded-xl md:grid-cols-4">
                {achievements.map((a) => (
                  <div key={a.label} className="glass-cell p-5">
                    <dd className="font-display text-3xl font-semibold tracking-tight">
                      <Counter value={a.value} prefix={a.prefix} suffix={a.suffix} plain={a.plain} />
                    </dd>
                    <dt className="mt-2 text-sm">
                      {a.label}
                      <span className="mt-1 block font-mono text-[0.62rem] uppercase tracking-[0.12em] text-faint">{a.org}</span>
                    </dt>
                  </div>
                ))}
              </dl>
              <p className="label mb-4 mt-10">Projects · held-out results</p>
              <dl className="glass-grid elev-2 grid grid-cols-2 rounded-xl md:grid-cols-4">
                {signal.map(({ slug, i }) => {
                  const p = projectBySlug[slug];
                  const m = p.metrics![i];
                  return (
                    <div key={slug} className="glass-cell p-5">
                      <dd className="font-display text-3xl font-semibold tracking-tight text-accent">
                        {m.gauge !== undefined ? <Gauge value={m.gauge} label={m.label} display={m.value} size={84} /> : m.value}
                      </dd>
                      <dt className="mt-2 text-sm">
                        {m.label}
                        <Link href={`/projects/${slug}/`} className="mt-1 block font-mono text-[0.62rem] uppercase tracking-[0.12em] text-faint hover:text-accent">
                          {p.title.split(" — ")[0]}
                        </Link>
                      </dt>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── TRACKS ───────── */}
      <section className="container-x pt-32" aria-labelledby="tracks-title">
        <SectionLabel index="04">Career tracks</SectionLabel>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
          <h2 id="tracks-title" className="t-2 max-w-2xl">One engineer, six ways to read the work.</h2>
          <p className="max-w-md text-sm text-muted">Each track gathers the experience, projects and skills for one role — with a matching CV.</p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tracks.map((t, i) => (
            <li key={t.id} className="reveal">
              <Link href={`/tracks/${t.id}/`} data-tilt="5" className="panel panel-hover group flex h-full flex-col p-6">
                <span className="font-mono text-xs text-accent">T.{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-3 mt-6 group-hover:text-accent">{t.title}</h3>
                <p className="mt-2 text-sm text-muted">{t.headline}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted group-hover:text-accent">
                  Open track <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── EXPERIENCE TEASER ───────── */}
      <section className="container-x pt-32" aria-labelledby="exp-title">
        <div data-tilt="1.5" className="glass-3 ticks grid overflow-hidden lg:grid-cols-12">
          <div className="p-8 sm:p-10 lg:col-span-7">
            <SectionLabel index="05">Operational history</SectionLabel>
            <h2 id="exp-title" className="t-2 mt-5">{huawei.title}</h2>
            <p className="mt-2 font-mono text-sm text-muted">{huawei.org} · {huawei.start} – {huawei.end}</p>
            <p className="mt-5 max-w-xl text-muted">{huawei.summary}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {huawei.streams?.map((s) => <li key={s.id} className="chip">{s.title}</li>)}
            </ul>
            <div className="mt-8"><ArrowLink href="/experience/">Full experience</ArrowLink></div>
          </div>
          <div className="relative border-t border-[var(--glass-line)] bg-[var(--glass-1)] p-8 sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0">
            <div className="glow-ring absolute -right-16 -top-16 h-64 w-64" aria-hidden />
            <p className="label">Highlights</p>
            <ul className="relative mt-5 space-y-4">
              {huawei.highlights?.map((h) => (
                <li key={h} className="flex gap-3 text-sm">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-live" aria-hidden />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────── CATEGORY INDEX ───────── */}
      <section className="container-x pt-32" aria-labelledby="index-title">
        <SectionLabel index="06">Project index</SectionLabel>
        <h2 id="index-title" className="t-2 mt-5">Browse by discipline</h2>
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {categories.map((c) => (
            <li key={c.id}>
              <Link href={`/projects/${c.id}/`} className="group grid grid-cols-12 items-center gap-4 py-5 transition-colors hover:bg-bg-2/60">
                <span className="col-span-2 font-mono text-xs text-faint sm:col-span-1">{String(projectsInCategory(c.id).length).padStart(2, "0")}</span>
                <span className="col-span-8 font-display text-xl font-medium tracking-tight group-hover:text-accent sm:col-span-5 sm:text-2xl">{c.title}</span>
                <span className="col-span-5 hidden text-sm text-muted sm:block">{c.eyebrow.toLowerCase()}</span>
                <ArrowUpRight className="col-span-2 h-5 w-5 justify-self-end text-faint transition-colors group-hover:text-accent sm:col-span-1" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ───────── CTA ───────── */}
      <section className="container-x pt-32" aria-labelledby="cta-title">
        <div className="glass-3 relative overflow-hidden rounded-3xl px-6 py-20 text-center sm:px-12">
          <div className="grid-bg absolute inset-0 opacity-70 [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]" aria-hidden />
          <div className="relative">
            <p className="label label-accent">Initiate connection</p>
            <h2 id="cta-title" className="t-1 mx-auto mt-5 max-w-3xl">Have a complex problem to solve? Let&apos;s engineer something intelligent.</h2>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/contact/" className="btn btn-primary">Let&apos;s connect</Link>
              <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">GitHub<span className="sr-only"> (opens in a new tab)</span></a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
