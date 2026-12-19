import { Mail } from "lucide-react";
import Link from "next/link";
import { categories } from "@/data/categories";
import { projectsInCategory } from "@/data/projects";
import { site } from "@/data/site";
import { tracks } from "@/data/tracks";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { Logo } from "./Header";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-line">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="flex items-center gap-3">
            <Logo />
            <div>
              <p className="font-display font-semibold">Abdul Basit</p>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">{site.role}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm text-muted">
            AI/ML, data engineering and AI automation — systems evaluated honestly and built to be used. {site.location}. {site.availability}.
          </p>
          <div className="mt-6 flex gap-2">
            <a href={site.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted hover:border-accent hover:text-accent">
              <GithubIcon />
            </a>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted hover:border-accent hover:text-accent">
              <LinkedinIcon />
            </a>
            <a href={`mailto:${site.email}`} aria-label={`Email ${site.email}`} className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted hover:border-accent hover:text-accent">
              <Mail className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
        <FooterCol title="Projects" links={categories.map((c) => ({ href: `/projects/${c.id}/`, label: `${c.short} (${projectsInCategory(c.id).length})` }))} className="md:col-span-4 md:columns-2" />
        <FooterCol title="Career tracks" links={tracks.map((t) => ({ href: `/tracks/${t.id}/`, label: t.title }))} className="md:col-span-2" />
        <FooterCol
          title="Site"
          links={[
            { href: "/projects/", label: "All projects" },
            { href: "/experience/", label: "Experience" },
            { href: "/skills/", label: "Skills" },
            { href: "/about/", label: "About" },
            { href: "/contact/", label: "Contact" },
          ]}
          className="md:col-span-2"
        />
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col justify-between gap-2 py-6 font-mono text-[0.68rem] text-faint sm:flex-row">
          <p>© {new Date().getFullYear()} Abdul Basit. All project metrics are taken from the projects' own repositories.</p>
          <p>33.6844° N · 73.0479° E</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, className = "" }: { title: string; links: { href: string; label: string }[]; className?: string }) {
  return (
    <nav aria-label={title} className={className}>
      <p className="label mb-4">{title}</p>
      <ul className="space-y-2 text-sm">
        {links.map((l) => (
          <li key={l.href} className="break-inside-avoid">
            <Link href={l.href} className="text-muted hover:text-accent">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
