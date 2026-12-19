import type { Metadata } from "next";
import { site } from "@/data/site";


export function abs(path = "/") {
  return site.url.replace(/\/$/, "") + (path.startsWith("/") ? path : `/${path}`);
}

export function pageMeta({ title, description, path, image }: { title: string; description: string; path: string; image?: string }): Metadata {
  const url = abs(path);
  const og = abs(image ?? "/og.png");
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: site.name, type: "website", images: [{ url: og, width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: [og] },
  };
}
