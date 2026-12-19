import { ArrowUpRight, Download, Mail } from "lucide-react";
import { asset } from "@/lib/base";
import type { ReactNode } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { Breadcrumbs, Coords } from "@/components/ui";
import { site } from "@/data/site";
import { CV } from "@/data/tracks";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact — Initiate Connection",
  description: "Contact Abdul Basit, AI/ML Engineer, Data Engineer and AI Automation Engineer in Islamabad — by email, LinkedIn or GitHub. Open to remote roles and relocation.",
  path: "/contact/",
});

const channels: { label: string; value: string; href: string; icon: ReactNode; primary?: boolean; external?: boolean }[] = [
  { label: "GitHub", value: "github.com/comp3ngrBasit", href: site.links.github, icon: <GithubIcon className="h-5 w-5" />, primary: true, external: true },
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: <Mail className="h-5 w-5" aria-hidden /> },
  { label: "LinkedIn", value: "linkedin.com/in/basit26", href: site.links.linkedin, icon: <LinkedinIcon className="h-5 w-5" />, external: true },
  { label: "Upwork", value: "Hire on Upwork", href: site.links.upwork, icon: <ArrowUpRight className="h-5 w-5" aria-hidden />, external: true },
  { label: "Fiverr", value: "Hire on Fiverr", href: site.links.fiverr, icon: <ArrowUpRight className="h-5 w-5" aria-hidden />, external: true },
];

export default function ContactPage() {
  return (
    <div className="pt-28">
      <section className="container-x">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Contact" }]} />
        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="label label-accent">Initiate connection</p>
            <h1 className="t-1 mt-4">Have a complex problem to solve? Let&apos;s engineer something intelligent.</h1>
            <p className="lead mt-6 max-w-xl">
              The quickest way to see what I build is GitHub. For roles and projects, email or LinkedIn reach me directly.
            </p>
            <p className="chip chip-live mt-8"><span className="dot dot-pulse" aria-hidden /> {site.availability} · {site.location}</p>
          </div>
          <ul className="space-y-3 lg:col-span-6">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`group flex items-center justify-between gap-4 rounded-2xl border p-5 transition-colors ${
                    c.primary ? "border-accent-2 bg-accent-2 text-white hover:shadow-[0_0_0_6px_var(--accent-soft)]" : "border-line bg-panel hover:border-accent"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-4">
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border ${c.primary ? "border-white/40" : "border-line text-accent"}`}>{c.icon}</span>
                    <span>
                      <span className={`block font-mono text-[0.65rem] uppercase tracking-[0.18em] ${c.primary ? "text-white" : "text-muted"}`}>{c.label}</span>
                      <span className="block break-all text-base font-medium sm:text-lg">{c.value}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  {c.external && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x mt-20" aria-labelledby="cvs">
        <div className="panel ticks p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 id="cvs" className="t-3">Download my CV</h2>
            <Coords>FORMAT // PDF</Coords>
          </div>
          <p className="mt-3 max-w-2xl text-sm text-muted">
            One CV covering AI automation, machine learning, data engineering, telecom and QA work — the same experience and projects as this site.
          </p>
          <a href={asset(`/cv/${CV}`)} download className="btn btn-primary mt-6">
            <Download className="h-4 w-4" aria-hidden /> Download CV (PDF)
          </a>
        </div>
      </section>
    </div>
  );
}
