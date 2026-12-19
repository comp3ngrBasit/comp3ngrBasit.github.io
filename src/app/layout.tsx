import type { Metadata, Viewport } from "next";
import { BootLoader } from "@/components/BootLoader";
import { CursorGlow } from "@/components/CursorGlow";
import { Environment } from "@/components/Environment";
import { TiltObserver } from "@/components/TiltObserver";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CounterAnimator, RevealObserver } from "@/components/Reveal";
import type { SearchItem } from "@/components/Search";
import { JsonLd } from "@/components/ui";
import { categories } from "@/data/categories";
import { abs } from "@/lib/seo";
import { asset } from "@/lib/base";
import { projectsInCategory, publicProjects } from "@/data/projects";
import { site } from "@/data/site";
import { tracks } from "@/data/tracks";
import { themeScript } from "@/lib/theme-script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | Abdul Basit" },
  description: site.description,
  applicationName: "Abdul Basit — Portfolio",
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "AI/ML Engineer Portfolio", "Machine Learning Engineer", "Data Engineer Portfolio", "AI Automation Engineer", "Python Developer",
    "LLM Engineer", "RAG Application Developer", "AI Agent Developer", "Supply Chain AI", "Predictive Analytics", "Telecom Automation",
  ],
  openGraph: { type: "website", siteName: site.name, title: site.title, description: site.description, url: site.url, images: [{ url: abs("/og.png"), width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [abs("/og.png")] },
  alternates: { canonical: site.url },
  icons: { icon: asset("/favicon.svg") },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07061a" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const catLinks = categories.map((c) => ({ href: `/projects/${c.id}/`, label: c.title, count: projectsInCategory(c.id).length }));
  const trackLinks = tracks.map((t) => ({ href: `/tracks/${t.id}/`, label: t.title }));
  const searchItems: SearchItem[] = [
    ...publicProjects.map((p) => ({
      title: p.title,
      href: `/projects/${p.slug}/`,
      kind: p.featured ? "Featured" : "Project",
      text: p.short,
      tags: p.tech.slice(0, 6).join(" · "),
    })),
    ...categories.map((c) => ({ title: c.title, href: `/projects/${c.id}/`, kind: "Category", text: c.intro, tags: c.eyebrow })),
    ...tracks.map((t) => ({ title: `${t.title} — career track`, href: `/tracks/${t.id}/`, kind: "Track", text: t.intro, tags: t.skills.slice(0, 5).join(" · ") })),
    { title: "Experience — Operational history", href: "/experience/", kind: "Page", text: "Huawei Mindrift PTCL GDSC", tags: "Huawei · Mindrift · PTCL" },
    { title: "Skills — Technical capabilities", href: "/skills/", kind: "Page", text: "skills technologies", tags: "Python · ML · Data · LLM" },
    { title: "About", href: "/about/", kind: "Page", text: "about education certifications", tags: "COMSATS · IBM · MathWorks" },
    { title: "Contact", href: "/contact/", kind: "Page", text: "email linkedin github contact", tags: site.email },
  ];

  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                "@id": `${site.url}/#person`,
                name: site.name,
                jobTitle: site.role,
                url: site.url,
                email: `mailto:${site.email}`,
                address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
                alumniOf: { "@type": "CollegeOrUniversity", name: "COMSATS University Islamabad" },
                worksFor: { "@type": "Organization", name: "Huawei Pakistan" },
                sameAs: [site.links.github, site.links.linkedin, site.links.upwork, site.links.fiverr],
                knowsAbout: ["Machine Learning", "Data Engineering", "AI Automation", "Large Language Models", "Retrieval-Augmented Generation", "Supply Chain Optimization", "Computer Vision", "Telecom Automation"],
              },
              { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: "Abdul Basit — Portfolio", publisher: { "@id": `${site.url}/#person` }, inLanguage: "en" },
            ],
          }}
        />
      </head>
      <body className="min-h-dvh text-ink">
        <Environment />
        <BootLoader />
        <Header categories={catLinks} tracks={trackLinks} total={publicProjects.length} searchItems={searchItems} />
        <main id="main">{children}</main>
        <Footer />
        <CursorGlow />
        <TiltObserver />
        <RevealObserver />
        <CounterAnimator />
      </body>
    </html>
  );
}
