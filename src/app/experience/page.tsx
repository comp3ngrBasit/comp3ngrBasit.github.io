import Link from "next/link";
import { Counter } from "@/components/Reveal";
import { Breadcrumbs, JsonLd, SectionLabel } from "@/components/ui";
import { achievements, certifications, education, programs, recognitions, roles } from "@/data/experience";
import { trackById } from "@/data/tracks";
import { abs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Experience — AI Automation Engineer at Huawei",
  description:
    "Experience of Abdul Basit: AI Automation Engineer at Huawei Pakistan (GSC) since 2024, AI-ML Engineer at Mindrift and Data Engineer at PTCL.",
  path: "/experience/",
});

export default function ExperiencePage() {
  return (
    <div className="pt-28">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
            { "@type": "ListItem", position: 2, name: "Experience", item: abs("/experience/") },
          ],
        }}
      />
      <section className="container-x">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Experience" }]} />
        <p className="label label-accent mt-8">Operational history</p>
        <h1 className="t-1 mt-4 max-w-4xl">Telecom-scale automation, data and machine learning.</h1>
        <p className="lead mt-6 max-w-3xl">
          A year as a Data Engineer at PTCL, then Huawei&apos;s Global Service Center since 2024, building ML pipelines, data workflows and network automation for telecom operations — alongside LTE/5G rollout — plus remote AI/ML work for Mindrift.
        </p>
      </section>

      {/* telecom KPI panel — the "live system" look */}
      <section className="container-x mt-14" aria-label="Achievements">
        <div className="glass-3 ticks relative overflow-hidden p-6 sm:p-8">
          <div className="glow-ring absolute -left-24 -top-24 h-72 w-72" aria-hidden />
          <div className="relative flex flex-wrap items-center justify-between gap-3">
            <p className="label">Impact panel</p>
            <span className="chip chip-live"><span className="dot dot-pulse" aria-hidden /> Huawei · GSC</span>
          </div>
          <dl className="glass-grid relative mt-6 grid grid-cols-2 rounded-xl md:grid-cols-4">
            {achievements.map((a) => (
              <div key={a.label} className="glass-cell p-5">
                <dd className="font-display text-4xl font-semibold tracking-tight">
                  <Counter value={a.value} prefix={a.prefix} suffix={a.suffix} plain={a.plain} />
                </dd>
                <dt className="mt-2 text-sm">
                  {a.label}
                  <span className="mt-1 block font-mono text-[0.62rem] uppercase tracking-[0.12em] text-live">▲ {a.org}</span>
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-x mt-20" aria-labelledby="timeline">
        <SectionLabel index="01">Timeline</SectionLabel>
        <h2 id="timeline" className="sr-only">Timeline</h2>
        <ol className="relative mt-10 border-l border-line pl-8 sm:pl-12">
          {roles.map((r, i) => (
            <li key={r.id} className="reveal relative pb-16 last:pb-0">
              <span className={`absolute -left-[calc(2rem+5px)] top-2 h-2.5 w-2.5 rounded-full sm:-left-[calc(3rem+5px)] ${i === 0 ? "bg-accent shadow-[0_0_0_6px_var(--accent-soft)]" : "border border-line-strong bg-bg"}`} aria-hidden />
              <p className="font-mono text-xs text-muted">{r.start} — {r.end}{r.type ? ` · ${r.type}` : ""} · {r.location}</p>
              <h3 className="t-2 mt-2">{r.title}</h3>
              <p className="mt-1 text-lg text-muted">{r.org}</p>
              {r.summary && <p className="mt-4 max-w-3xl text-muted">{r.summary}</p>}

              {r.streams && (
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                  {r.streams.map((s) => (
                    <div key={s.id} data-tilt="3" className="panel p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="t-3 text-base">{s.title}</p>
                        <span className="flex flex-wrap gap-1">
                          {s.tracks.map((t) => (
                            <Link key={t} href={`/tracks/${t}/`} className="chip text-[0.6rem] hover:border-accent hover:text-accent">{trackById[t].role}</Link>
                          ))}
                        </span>
                      </div>
                      <ul className="mt-4 space-y-2">
                        {s.bullets.map((b) => (
                          <li key={b} className="flex gap-3 text-sm text-muted"><span className="mt-2 h-1 w-3 shrink-0 bg-accent" aria-hidden />{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              {r.bullets && (
                <ul className="mt-6 grid max-w-4xl gap-2 sm:grid-cols-2">
                  {r.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-sm text-muted"><span className="mt-2 h-1 w-3 shrink-0 bg-accent" aria-hidden />{b}</li>
                  ))}
                </ul>
              )}
              {r.stack && (
                <ul className="mt-6 flex max-w-4xl flex-wrap gap-1.5" aria-label={`Technologies at ${r.org}`}>
                  {r.stack.map((s) => (
                    <li key={s} className="rounded border border-line px-2 py-0.5 font-mono text-[0.68rem] text-muted">{s}</li>
                  ))}
                </ul>
              )}
              {r.highlights && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {r.highlights.map((h) => <span key={h} className="chip chip-live">{h}</span>)}
                </div>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="container-x mt-24 grid gap-6 lg:grid-cols-3" aria-label="Education, certifications and recognition">
        <div className="panel p-6 sm:p-8">
          <p className="label">Education</p>
          <p className="t-3 mt-4">{education.degree}</p>
          <p className="mt-1 text-sm text-muted">{education.school}</p>
          <p className="mt-2 font-mono text-xs text-faint">{education.start} – {education.end}</p>
          <p className="mt-4 text-sm text-muted">{education.project}</p>
          <Link href="/projects/ai-garbage-sorting-system/" className="mt-3 inline-block text-sm text-accent link-u">Final-year project →</Link>
        </div>
        <div className="panel p-6 sm:p-8">
          <p className="label">Certifications & programmes</p>
          <ul className="mt-4 space-y-4">
            {certifications.map((c) => (
              <li key={c.title}><p className="font-medium">{c.title}</p><p className="text-sm text-muted">{c.issuer}</p></li>
            ))}
            {programs.map((c) => (
              <li key={c.title}><p className="font-medium">{c.title}</p><p className="text-sm text-muted">{c.year}</p></li>
            ))}
          </ul>
        </div>
        <div className="panel p-6 sm:p-8">
          <p className="label">Recognition</p>
          <ul className="mt-4 space-y-3">
            {recognitions.map((r) => (
              <li key={r} className="flex gap-3 text-sm"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-live" aria-hidden />{r}</li>
            ))}
            <li className="flex gap-3 text-sm"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-live" aria-hidden />8+ Starbeen Awards — Huawei Pakistan</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
