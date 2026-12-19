"use client";

import Fuse from "fuse.js";
import { ArrowUpRight, Search as SearchIcon, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

export interface SearchItem {
  title: string;
  href: string;
  kind: string;
  text: string;
  tags: string;
}

export function SearchButton({ items }: { items: SearchItem[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "/" && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden h-9 items-center gap-3 rounded-full border border-line px-3 text-sm text-muted transition-colors hover:border-accent hover:text-ink md:flex"
      >
        <SearchIcon className="h-4 w-4" aria-hidden />
        <span className="pr-6">Search<span className="sr-only"> projects and pages</span></span>
        <kbd aria-hidden className="font-mono text-[0.65rem] tracking-wider text-faint">⌘K</kbd>
      </button>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted md:hidden"
        aria-label="Search projects and pages"
      >
        <SearchIcon className="h-4 w-4" aria-hidden />
      </button>
      {open && <SearchDialog items={items} onClose={() => setOpen(false)} />}
    </>
  );
}

function SearchDialog({ items, onClose }: { items: SearchItem[]; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const fuse = useMemo(
    () => new Fuse(items, { keys: [{ name: "title", weight: 3 }, { name: "tags", weight: 2 }, "text"], threshold: 0.35, ignoreLocation: true }),
    [items],
  );
  const results = q.trim() ? fuse.search(q).slice(0, 8).map((r) => r.item) : items.filter((i) => i.kind === "Featured").slice(0, 6);

  useEffect(() => {
    input.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);
  useEffect(() => setActive(0), [q]);

  function onKey(e: React.KeyboardEvent) {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    }
    if (e.key === "Enter" && results[active]) {
      window.location.href = results[active].href;
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-black/60 p-4 pt-[12vh] backdrop-blur-sm" onClick={onClose} role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search"
        className="glass-3 ticks w-full max-w-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKey}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <SearchIcon className="h-4 w-4 text-accent" aria-hidden />
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search projects, technologies, pages…"
            className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-faint"
            aria-label="Search query"
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${active}` : undefined}
          />
          <button type="button" onClick={onClose} className="text-muted hover:text-accent" aria-label="Close search">
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>
        <ul id="search-results" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
          {!q.trim() && <li className="label px-3 py-2">Featured</li>}
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No matches for “{q}”.</li>}
          {results.map((r, i) => (
            <li key={r.href} id={`sr-${i}`} role="option" aria-selected={i === active}>
              <Link
                href={r.href}
                onClick={onClose}
                onMouseEnter={() => setActive(i)}
                className={`flex items-center justify-between gap-4 rounded-lg px-3 py-2.5 ${i === active ? "bg-bg-2" : ""}`}
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">{r.title}</span>
                  <span className="block truncate text-xs text-muted">{r.tags}</span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="label text-[0.6rem]">{r.kind}</span>
                  <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex gap-4 border-t border-line px-4 py-2 font-mono text-[0.65rem] text-faint">
          <span>↑↓ navigate</span>
          <span>↵ open</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}
