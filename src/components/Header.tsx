"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SearchButton, type SearchItem } from "./Search";
import { ThemeToggle } from "./ThemeToggle";

interface MenuLink {
  href: string;
  label: string;
  count?: number;
  eyebrow?: string;
}

export function Header({
  categories,
  tracks,
  total,
  searchItems,
}: {
  categories: MenuLink[];
  tracks: MenuLink[];
  total: number;
  searchItems: SearchItem[];
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState<null | "projects" | "tracks">(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(null), setMobile(false));
    document.addEventListener("click", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const is = (p: string) => pathname === p || pathname.startsWith(p);

  return (
    <header
      ref={ref}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open || mobile ? "header-glass" : "border-b border-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" className="group flex items-center gap-3">
          <Logo />
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-[0.98rem] font-semibold tracking-tight">Abdul Basit</span>
            <span className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">AI · Data · Automation</span>
          </span>
          <span className="sr-only sm:hidden">Abdul Basit — home</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <DropButton label="Projects" active={is("/projects")} expanded={open === "projects"} onClick={() => setOpen(open === "projects" ? null : "projects")} />
          <DropButton label="Tracks" active={is("/tracks")} expanded={open === "tracks"} onClick={() => setOpen(open === "tracks" ? null : "tracks")} />
          {[
            ["/experience/", "Experience"],
            ["/skills/", "Skills"],
            ["/about/", "About"],
            ["/contact/", "Contact"],
          ].map(([href, label]) => (
            <Link key={href} href={href} aria-current={is(href) ? "page" : undefined} className={`rounded-full px-3.5 py-2 text-sm transition-colors hover:text-ink ${is(href) ? "text-ink" : "text-muted"}`}>
              {label}
              {is(href) && <span className="mx-auto mt-0.5 block h-px w-4 bg-accent" />}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <SearchButton items={searchItems} />
          <ThemeToggle />
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted lg:hidden"
            onClick={() => setMobile((m) => !m)}
            aria-expanded={mobile}
            aria-controls="mobile-nav"
            aria-label={mobile ? "Close menu" : "Open menu"}
          >
            {mobile ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="hidden border-t border-line lg:block">
          <div className="container-x grid grid-cols-12 gap-8 py-8">
            <div className="col-span-3">
              <p className="label label-accent">{open === "projects" ? "Project index" : "Career tracks"}</p>
              <p className="mt-3 text-sm text-muted">
                {open === "projects"
                  ? `${total} projects in ${categories.length} categories. Each has one case-study page.`
                  : "One page per role: the experience, projects and skills that matter for it, with a matching CV."}
              </p>
              {open === "projects" && (
                <Link href="/projects/" className="btn btn-ghost btn-sm mt-5">
                  All projects
                </Link>
              )}
            </div>
            <ul className="col-span-9 grid grid-cols-3 gap-x-6 gap-y-1">
              {(open === "projects" ? categories : tracks).map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 hover:bg-bg-2">
                    <span className="text-sm group-hover:text-accent">{c.label}</span>
                    {c.count !== undefined && <span className="font-mono text-xs text-faint">{String(c.count).padStart(2, "0")}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {mobile && (
        <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line lg:hidden">
          <div className="container-x space-y-6 py-6">
            <MobileGroup title="Projects" links={[{ href: "/projects/", label: "All projects", count: total }, ...categories]} />
            <MobileGroup title="Career tracks" links={tracks} />
            <MobileGroup
              title="Pages"
              links={[
                { href: "/experience/", label: "Experience" },
                { href: "/skills/", label: "Skills" },
                { href: "/about/", label: "About" },
                { href: "/contact/", label: "Contact" },
              ]}
            />
          </div>
        </nav>
      )}
    </header>
  );
}

function DropButton({ label, active, expanded, onClick }: { label: string; active: boolean; expanded: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-expanded={expanded}
      className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-sm transition-colors hover:text-ink ${active || expanded ? "text-ink" : "text-muted"}`}
    >
      {label}
      <ChevronDown className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180 text-accent" : ""}`} aria-hidden />
    </button>
  );
}

function MobileGroup({ title, links }: { title: string; links: MenuLink[] }) {
  return (
    <div>
      <p className="label mb-2">{title}</p>
      <ul className="grid grid-cols-1 gap-0.5 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="flex items-center justify-between rounded-lg px-2 py-2 text-[0.95rem] hover:bg-bg-2">
              {l.label}
              {l.count !== undefined && <span className="font-mono text-xs text-faint">{l.count}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden className="shrink-0">
      <rect x="0.5" y="0.5" width="39" height="39" rx="9" fill="none" stroke="var(--border-strong)" />
      <path d="M9 29 L17 11 L25 29" fill="none" stroke="var(--text)" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M12.5 22 H21.5" stroke="var(--text)" strokeWidth="2.2" />
      <path d="M25 11 V29 M25 11 H29 a4.5 4.5 0 0 1 0 9 H25 M25 20 H30 a4.5 4.5 0 0 1 0 9 H25" fill="none" stroke="var(--accent)" strokeWidth="2.2" />
      <circle cx="9" cy="29" r="1.8" fill="var(--accent)" />
    </svg>
  );
}
