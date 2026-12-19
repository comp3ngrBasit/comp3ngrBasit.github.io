import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Origin, Status } from "@/data/types";

export function SectionLabel({ index, children, className = "" }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={`label flex items-center gap-3 ${className}`}>
      {index && <span className="text-accent">{index}</span>}
      <span className="h-px w-8 bg-line-strong" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

export function StatusChip({ status }: { status: Status }) {
  const live = status === "Active";
  const warn = status === "In progress" || status === "Prototype" || status === "Showcase only";
  return (
    <span className={`chip ${live ? "chip-live" : warn ? "chip-accent" : ""}`}>
      <span className={`dot ${live ? "dot-pulse" : ""}`} aria-hidden />
      {status}
    </span>
  );
}

export function OriginChip({ origin }: { origin: Origin }) {
  return <span className={`chip ${origin === "Original" || origin === "Client work" ? "chip-tech" : ""}`}>{origin}</span>;
}

export function VerifiedTick({ label = "Verified in repository" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-live" title={label}>
      <Check className="h-3 w-3" aria-hidden />
      verified
    </span>
  );
}

export function ExternalLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-ink hover:text-accent">
      <span className="link-u">{children}</span>
      <ArrowUpRight className="h-4 w-4 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-faint">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {it.href ? (
              <Link href={it.href} className="hover:text-accent">
                {it.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-muted">
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Coords({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span aria-hidden className={`font-tech text-[0.58rem] tracking-[0.2em] text-[var(--hi-text)] ${className}`}>
      {children}
    </span>
  );
}
