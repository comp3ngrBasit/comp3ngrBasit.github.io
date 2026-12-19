import { Download } from "lucide-react";
import { asset } from "@/lib/base";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectCard } from "@/components/ProjectCard";
import { ArrowLink, Breadcrumbs, JsonLd, SectionLabel } from "@/components/ui";
import { roles } from "@/data/experience";
import { featuredProjects, projectsInTrack } from "@/data/projects";
import { trackById, tracks } from "@/data/tracks";
import type { TrackId } from "@/data/types";
import { abs, pageMeta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return tracks.map((t) => ({ track: t.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ track: string }> }): Promise<Metadata> {
  const { track } = await params;
  const t = trackById[track as TrackId];
  if (!t) return {};
  return pageMeta({ title: t.seoTitle, description: t.seoDescription, path: `/tracks/${t.id}/` });
}

export default async function TrackPage({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params;
  const t = trackById[track as TrackId];
  if (!t) notFound();
  const list = projectsInTrack(t.id).sort((a, b) => (a.featured ?? 99) - (b.featured ?? 99) || (b.metrics?.length ?? 0) - (a.metrics?.length ?? 0));
  const shown = list.length ? list.slice(0, 9) : featuredProjects.slice(0, 3);
  const relevantRoles = roles
    .map((r) => {
      const streams = r.streams?.filter((s) => s.tracks.includes(t.id));
      return { r, streams };
    })
    .filter(({ r, streams }) => (streams && streams.length) || (!r.streams && r.bullets && r.tracks?.includes(t.id)));

  return (
    <div className="pt-28">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          name: t.seoTitle,
          url: abs(`/tracks/${t.id}/`),
          mainEntity: { "@id": `${abs("/")}#person` },
        }}
      />
      <section className="container-x">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Tracks" }, { label: t.title }]} />
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="label label-accent">Career track · {t.role}</p>
            <h1 className="t-1 mt-4">{t.title}</h1>
            <p className="mt-5 font-display text-xl text-ink/90">{t.headline}</p>
            <p className="lead mt-5 max-w-3xl">{t.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {t.cv && (
                <a href={asset(`/cv/${t.cv}`)} download className="btn btn-primary">
                  <Download className="h-4 w-4" aria-hidden /> Download CV<span className="sr-only"> (PDF)</span>
                </a>
              )}
              <Link href="/contact/" className="btn btn-ghost">Contact</Link>
            </div>
          </div>
          <aside className="lg:col-span-4">
            <div className="panel p-6">
              <p className="label">Core skills for this role</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {t.skills.map((s) => <li key={s} className="chip">{s}</li>)}
              </ul>
              <div className="mt-6 border-t border-line pt-4"><ArrowLink href="/skills/">All skills</ArrowLink></div>
            </div>
          </aside>
        </div>
      </section>

      {relevantRoles.length > 0 && (
        <section className="container-x mt-20" aria-labelledby="t-exp">
          <SectionLabel index="01">Relevant experience</SectionLabel>
          <h2 id="t-exp" className="sr-only">Relevant experience</h2>
          <ol className="mt-8 space-y-5">
            {relevantRoles.map(({ r, streams }) => (
              <li key={r.id} className="panel grid gap-6 p-6 sm:p-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  <p className="t-3">{r.title}</p>
                  <p className="mt-1 text-sm text-muted">{r.org}</p>
                  <p className="mt-2 font-mono text-xs text-faint">{r.start} – {r.end}{r.type ? ` · ${r.type}` : ""}</p>
                </div>
                <div className="space-y-5 md:col-span-8">
                  {(streams?.length ? streams : [{ id: "main", title: "", bullets: r.bullets ?? [] }]).map((s) => (
                    <div key={s.id}>
                      {s.title && <p className="label mb-2 text-accent">{s.title}</p>}
                      <ul className="space-y-2">
                        {s.bullets.map((b) => (
                          <li key={b} className="flex gap-3 text-sm text-muted"><span className="mt-2 h-1 w-3 shrink-0 bg-accent" aria-hidden />{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6"><ArrowLink href="/experience/">Full experience</ArrowLink></div>
        </section>
      )}

      <section className="container-x mt-20" aria-labelledby="t-proj">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionLabel index="02">{list.length ? "Relevant projects" : "Selected projects"}</SectionLabel>
            <h2 id="t-proj" className="t-2 mt-4">{list.length ? `${list.length} projects for this role` : "Engineering work"}</h2>
          </div>
          <ArrowLink href="/projects/">All projects</ArrowLink>
        </div>
        {t.id === "telecom" && (
          <p className="mt-4 max-w-2xl text-sm text-muted">
            Telecom work was done inside Huawei and is not public, so this track leads with experience. The projects below show the same automation, KPI analytics and quality engineering skills on public data.
          </p>
        )}
        <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {(t.id === "telecom" ? featuredProjects.filter((p) => ["energy-grid-intelligence", "enterprise-qa-security-auditor", "urban-mobility-intelligence"].includes(p.slug)) : shown).map((p) => (
            <li key={p.slug}><ProjectCard p={p} /></li>
          ))}
        </ul>
      </section>

      <nav aria-label="Other tracks" className="container-x mt-20">
        <p className="label mb-4">Other tracks</p>
        <ul className="flex flex-wrap gap-2">
          {tracks.filter((o) => o.id !== t.id).map((o) => (
            <li key={o.id}><Link href={`/tracks/${o.id}/`} className="chip hover:border-accent hover:text-accent">{o.title}</Link></li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
