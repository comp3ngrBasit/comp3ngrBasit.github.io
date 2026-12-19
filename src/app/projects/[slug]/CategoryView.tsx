import Link from "next/link";
import { asset } from "@/lib/base";
import { ChartArt } from "@/components/ChartArt";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { Breadcrumbs, JsonLd, OriginChip, StatusChip, VerifiedTick } from "@/components/ui";
import { categories } from "@/data/categories";
import { projectsInCategory } from "@/data/projects";
import type { Category } from "@/data/types";
import { abs } from "@/lib/seo";

export function CategoryView({ cat }: { cat: Category }) {
  const list = projectsInCategory(cat.id).sort(
    (a, b) => (a.category === cat.id ? 0 : 1) - (b.category === cat.id ? 0 : 1) || (a.featured ?? 99) - (b.featured ?? 99),
  );
  const featured = list.find((p) => p.featured) ?? list.find((p) => p.metrics?.length) ?? list[0];
  const rest = list.filter((p) => p !== featured);
  const cards = Object.fromEntries(rest.map((p) => [p.slug, <ProjectCard key={p.slug} p={p} />]));
  const idx = categories.findIndex((c) => c.id === cat.id);
  const prev = categories[(idx - 1 + categories.length) % categories.length];
  const next = categories[(idx + 1) % categories.length];
  const own = list.filter((p) => p.category === cat.id).length;
  const techCount = new Set(list.flatMap((p) => p.tech)).size;
  const withMetrics = list.filter((p) => p.metrics?.length).length;

  return (
    <div className="pt-28">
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
              ],
            },
            {
              "@type": "CollectionPage",
              name: cat.seoTitle,
              description: cat.seoDescription,
              url: abs(`/projects/${cat.id}/`),
              hasPart: list.map((p) => ({ "@type": "CreativeWork", name: p.title, url: abs(`/projects/${p.slug}/`) })),
            },
          ],
        }}
      />
      <section className="container-x">
        <Breadcrumbs items={[{ href: "/", label: "Home" }, { href: "/projects/", label: "Projects" }, { label: cat.short }]} />
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label label-accent">{cat.eyebrow}</p>
            <h1 className="t-1 mt-4">{cat.title}</h1>
            <p className="lead mt-6 max-w-2xl">{cat.intro}</p>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6">
              <Stat k="Projects" v={list.length} />
              <Stat k="Primary here" v={own} />
              <Stat k="With verified metrics" v={withMetrics} />
              <Stat k="Technologies" v={techCount} />
            </dl>
          </div>
          <div className="relative hidden lg:col-span-5 lg:block">
            <div data-tilt="6" className="glass-3 ticks grid-bg relative aspect-[16/11] overflow-hidden">
              <div className="glow-ring absolute inset-0" aria-hidden />
              <ChartArt seed={cat.id} category={cat.id} label={cat.eyebrow} className="relative h-full w-full p-6" />
              <span className="absolute left-4 top-4 font-tech text-[0.58rem] tracking-[0.2em] text-tech">CAT.{String(idx + 1).padStart(2, "0")}</span>
              <span className="absolute bottom-4 right-4 font-mono text-[0.62rem] text-faint">{list.length} RECORDS</span>
            </div>
          </div>
        </div>
      </section>

      {featured && (
        <section className="container-x mt-16" aria-labelledby="cat-featured">
          <h2 className="label mb-4" id="cat-featured">Featured in {cat.short}</h2>
          <article data-tilt="1.5" className="glass-3 ticks group relative grid overflow-hidden md:grid-cols-12">
            <div className="relative min-h-56 border-b border-[var(--glass-line)] bg-[var(--glass-1)] md:col-span-6 md:border-b-0 md:border-r">
              {featured.images?.[0] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={asset(featured.images[0].src)} alt={`${featured.title}: ${featured.images[0].caption}`} width={featured.images[0].w} height={featured.images[0].h} className="absolute inset-0 h-full w-full object-cover object-top" />
              ) : (
                <div className="absolute inset-0 grid place-items-center">
                  <ChartArt seed={featured.slug} category={featured.category} metric={featured.metrics?.find((m) => m.gauge !== undefined)} className="h-full w-full p-4" />
                </div>
              )}
            </div>
            <div className="p-7 sm:p-9 md:col-span-6">
              <div className="flex flex-wrap gap-2">
                <StatusChip status={featured.status} />
                <OriginChip origin={featured.origin} />
              </div>
              <h2 className="t-2 mt-5">
                <Link href={`/projects/${featured.slug}/`} className="after:absolute after:inset-0 hover:text-accent">{featured.title}</Link>
              </h2>
              <p className="mt-4 text-muted">{featured.short}</p>
              {featured.metrics && (
                <dl className="mt-6 grid grid-cols-2 gap-4">
                  {featured.metrics.slice(0, 2).map((m) => (
                    <div key={m.label}>
                      <dd className="font-display text-3xl font-semibold text-accent">{m.value}</dd>
                      <dt className="text-sm text-muted">
                        {m.label} <span className="block"><VerifiedTick /></span>
                      </dt>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </article>
        </section>
      )}

      {rest.length > 0 && (
        <section className="container-x mt-16" aria-labelledby="cat-all">
          <h2 id="cat-all" className="sr-only">All {cat.title} projects</h2>
          <ProjectExplorer projects={rest} cards={cards} />
        </section>
      )}

      <nav aria-label="Other categories" className="container-x mt-24 grid gap-4 sm:grid-cols-2">
        <Link href={`/projects/${prev.id}/`} className="panel panel-hover p-6">
          <span className="label">← Previous category</span>
          <span className="t-3 mt-2 block">{prev.title}</span>
        </Link>
        <Link href={`/projects/${next.id}/`} className="panel panel-hover p-6 text-right">
          <span className="label">Next category →</span>
          <span className="t-3 mt-2 block">{next.title}</span>
        </Link>
      </nav>
    </div>
  );
}

function Stat({ k, v }: { k: string; v: number }) {
  return (
    <div>
      <dt className="label text-[0.6rem]">{k}</dt>
      <dd className="font-display text-3xl font-semibold">{String(v).padStart(2, "0")}</dd>
    </div>
  );
}
