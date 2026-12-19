import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { Breadcrumbs, JsonLd, SectionLabel } from "@/components/ui";
import { categories } from "@/data/categories";
import { projectsInCategory, publicProjects } from "@/data/projects";
import { abs, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Machine Learning, Data Engineering & AI Automation Projects",
  description: `All ${publicProjects.length} projects by Abdul Basit across AI/ML, data engineering, AI automation, computer vision, supply chain and web, with verified results.`,
  path: "/projects/",
});

export default function ProjectsPage() {
  const sorted = [...publicProjects].sort((a, b) => (a.featured ?? 99) - (b.featured ?? 99) || (a.category === "learning-research" ? 1 : 0) - (b.category === "learning-research" ? 1 : 0));
  const cards = Object.fromEntries(sorted.map((p) => [p.slug, <ProjectCard key={p.slug} p={p} />]));
  return (
    <div className="container-x pt-32">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
            { "@type": "ListItem", position: 2, name: "Projects", item: abs("/projects/") },
          ],
        }}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Projects" }]} />
      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionLabel index="∑">Project index</SectionLabel>
          <h1 className="t-1 mt-5">Every project, one standard.</h1>
          <p className="lead mt-6 max-w-2xl">
            {publicProjects.length} projects across AI and machine learning, data engineering, AI automation, computer vision, supply chain, logistics, geospatial
            intelligence, web software and QA. Each one is labelled with its status and origin — original, client work or an extension of someone else&apos;s open-source project — and every metric is taken from its repository.
          </p>
        </div>
        <nav aria-label="Categories" className="lg:col-span-5">
          <ul className="grid grid-cols-2 gap-2">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/projects/${c.id}/`} className="flex items-center justify-between rounded-lg border border-line px-3 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-ink">
                  <span className="truncate">{c.short}</span>
                  <span className="ml-2 font-mono text-xs text-faint">{projectsInCategory(c.id).length}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mt-14">
        <h2 className="sr-only">Project list</h2>
        <ProjectExplorer projects={sorted} cards={cards} />
      </div>
    </div>
  );
}
