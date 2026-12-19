import { Breadcrumbs, SectionLabel } from "@/components/ui";
import { capabilityGroups, skillGroups, type Level } from "@/data/skills";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Technical Capabilities — AI, LLM, Data & Engineering Skills",
  description:
    "Technical skills of Abdul Basit: LLMs, RAG, agents and MCP, Python, machine learning, Azure, dbt and Airflow data engineering, FastAPI, React and Docker.",
  path: "/skills/",
});

const width: Record<Level, string> = { Fluent: "92%", Experienced: "72%", Familiar: "48%" };

export default function SkillsPage() {
  return (
    <div className="pt-28">
      <section className="container-x">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Skills" }]} />
        <p className="label label-accent mt-8">Technical capabilities</p>
        <h1 className="t-1 mt-4 max-w-4xl">The working toolkit.</h1>
        <p className="lead mt-6 max-w-3xl">
          Self-assessed levels for each skill, followed by the technologies actually used in the published repositories and at Huawei.
        </p>
        <ul className="mt-8 flex flex-wrap gap-6 font-mono text-xs text-muted" aria-label="Level legend">
          {(Object.keys(width) as Level[]).map((l) => (
            <li key={l} className="flex items-center gap-2">
              <span className="relative h-1.5 w-16 rounded-full bg-line"><span className="absolute inset-y-0 left-0 rounded-full bg-live" style={{ width: width[l] }} /></span>
              {l}
            </li>
          ))}
        </ul>
      </section>

      <section className="container-x mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3" aria-label="Skill levels">
        {skillGroups.map((g) => (
          <div key={g.id} data-tilt="3" className="panel reveal p-6">
            <h2 className="t-3 text-accent">{g.title}</h2>
            <p className="mt-1 text-sm text-muted">{g.blurb}</p>
            <ul className="mt-6 space-y-4">
              {g.skills.map((s) => (
                <li key={s.name}>
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span>{s.name}</span>
                    <span className="font-mono text-[0.68rem] text-muted">{s.level}</span>
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-[var(--glass-line)]" role="img" aria-label={`${s.name}: ${s.level}`}>
                    <div className="h-full rounded-full bg-gradient-to-r from-live to-glow" style={{ width: width[s.level] }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="container-x mt-24" aria-labelledby="used">
        <SectionLabel index="02">Used in practice</SectionLabel>
        <h2 id="used" className="t-2 mt-4">Technologies in the published work</h2>
        <div className="glass-grid mt-10 grid rounded-2xl md:grid-cols-2">
          {capabilityGroups.map((g) => (
            <div key={g.title} className="glass-cell hoverable group p-7">
              <h3 className="t-3">{g.title}</h3>
              <p className="mt-1 text-sm text-muted">{g.note}</p>
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {g.items.map((i) => (
                  <li key={i} className="rounded-md border border-line px-2 py-1 font-mono text-[0.72rem] text-muted transition-colors group-hover:border-line-strong group-hover:text-ink">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
