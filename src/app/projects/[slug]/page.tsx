import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, categoryById } from "@/data/categories";
import { projectBySlug, publicProjects } from "@/data/projects";
import type { CategoryId } from "@/data/types";
import { pageMeta } from "@/lib/seo";
import { CategoryView } from "./CategoryView";
import { ProjectView } from "./ProjectView";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...categories.map((c) => ({ slug: c.id })), ...publicProjects.map((p) => ({ slug: p.slug }))];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = categoryById[slug as CategoryId];
  if (cat) return pageMeta({ title: cat.seoTitle, description: cat.seoDescription, path: `/projects/${cat.id}/` });
  const p = projectBySlug[slug];
  if (!p) return {};
  const desc = p.short.length > 158 ? p.short.slice(0, 155).replace(/\s+\S*$/, "") + "…" : p.short;
  return pageMeta({ title: p.title, description: desc, path: `/projects/${p.slug}/`, image: p.images?.[0]?.src });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = categoryById[slug as CategoryId];
  if (cat) return <CategoryView cat={cat} />;
  const p = projectBySlug[slug];
  if (!p) notFound();
  return <ProjectView p={p} />;
}
