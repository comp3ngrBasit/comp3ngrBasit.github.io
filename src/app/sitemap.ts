import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { publicProjects } from "@/data/projects";
import { tracks } from "@/data/tracks";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number) => ({ url: abs(path), lastModified: now, changeFrequency: "monthly" as const, priority });
  return [
    page("/", 1),
    page("/projects/", 0.9),
    ...categories.map((c) => page(`/projects/${c.id}/`, 0.8)),
    ...publicProjects.map((p) => page(`/projects/${p.slug}/`, p.featured ? 0.8 : p.category === "learning-research" ? 0.4 : 0.6)),
    ...tracks.map((t) => page(`/tracks/${t.id}/`, 0.7)),
    page("/experience/", 0.8),
    page("/skills/", 0.6),
    page("/about/", 0.6),
    page("/contact/", 0.6),
  ];
}
