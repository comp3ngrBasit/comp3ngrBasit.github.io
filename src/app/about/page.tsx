import Link from "next/link";
import { ArrowLink, Breadcrumbs, Coords, SectionLabel } from "@/components/ui";
import { certifications, education } from "@/data/experience";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About — System Architect",
  description:
    "About Abdul Basit, AI Automation Engineer and COMSATS Computer Engineering graduate: machine learning, data engineering, LLMs, RAG and telecom automation.",
  path: "/about/",
});

const expertise = [
  ["AI & Machine Learning", "Computer vision, sequence models, gradient boosting, Bayesian models — validated on held-out time periods."],
  ["Data Engineering", "Azure Data Factory, Databricks, PySpark, dbt, DuckDB, Airflow and PostgreSQL/PostGIS pipelines."],
  ["Intelligent Automation", "n8n and Make.com workflows, approval flows, alerting and API integrations."],
  ["Python Development", "FastAPI services, data tooling, test suites and CLI pipelines."],
  ["Data Analytics", "Statistical testing, forecasting, KPI dashboards in Power BI and Streamlit."],
  ["Telecom Automation", "LTE/5G performance analysis, KPI monitoring and RF rollout at Huawei."],
  ["LLMs & RAG", "RAG copilots, prompt strategies evaluated with RAGAS, MCP integration and LoRA fine-tuning."],
];

const principles = [
  ["Honest evaluation", "Chronological splits, leakage checks and comparison with the baseline a planner would really use."],
  ["Say what is simulated", "When public data lacks something, it is simulated, labelled and never presented as real."],
  ["Ship the whole system", "A model is finished when it has an API, a dashboard, tests and a way to run it."],
  ["Credit the work", "Extended open-source projects say whose work they build on and what changed."],
];

export default function AboutPage() {
  return (
    <div className="pt-28">
      <section className="container-x">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "About" }]} />
        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label label-accent">System architect / About me</p>
            <h1 className="t-1 mt-4">I build systems that turn raw data into decisions.</h1>
            <div className="prose-body lead mt-8 max-w-2xl space-y-5">
              <p>
                I&apos;m Abdul Basit, an AI Automation Engineer at Huawei Pakistan&apos;s Global Service Center in Islamabad, with a B.Sc. in Computer Engineering from COMSATS University Islamabad.
                My work sits where machine learning, data engineering and automation meet: ML pipelines for telecom data, Azure data workflows, network KPI automation and LLM-based tools.
              </p>
              <p>
                Outside work I build end-to-end platforms on real public data — supply-chain intelligence with a RAG copilot, energy-grid forecasting with Bayesian models, geospatial traffic intelligence and computer-vision fight analysis — and I document what each one can and cannot do.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/projects/" className="btn btn-primary">See the work</Link>
              <Link href="/experience/" className="btn btn-ghost">Experience</Link>
            </div>
          </div>
          <aside className="lg:col-span-5">
            <div data-tilt="3" className="glass-3 ticks relative overflow-hidden p-7">
              <Coords>ID // ABDUL-BASIT</Coords>
              <dl className="mt-6 space-y-4 text-sm">
                {[
                  ["Role", site.role],
                  ["Organisation", "Huawei Pakistan (GSC)"],
                  ["Based in", site.location],
                  ["Availability", site.availability],
                  ["Education", `${education.degree}, COMSATS (${education.start} – ${education.end})`],
                  ["Certifications", certifications.map((c) => c.title).join(" · ")],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-3 gap-4 border-b border-line pb-3 last:border-0">
                    <dt className="label text-[0.6rem]">{k}</dt>
                    <dd className="col-span-2">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <section className="container-x mt-24" aria-labelledby="expertise">
        <SectionLabel index="01">Expertise</SectionLabel>
        <h2 id="expertise" className="t-2 mt-4">Seven areas of practice</h2>
        <ul className="glass-grid mt-10 grid rounded-2xl sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map(([t, d], i) => (
            <li key={t} className="reveal glass-cell hoverable p-6">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="t-3 mt-5 text-base">{t}</h3>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </li>
          ))}
          <li className="glass-cell p-6">
            <ArrowLink href="/skills/">Full skills list</ArrowLink>
          </li>
        </ul>
      </section>

      <section className="container-x mt-24" aria-labelledby="principles">
        <SectionLabel index="02">Principles</SectionLabel>
        <h2 id="principles" className="t-2 mt-4">How I work</h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {principles.map(([t, d]) => (
            <li key={t} data-tilt="3" className="panel p-6">
              <h3 className="t-3">{t}</h3>
              <p className="mt-2 text-muted">{d}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
