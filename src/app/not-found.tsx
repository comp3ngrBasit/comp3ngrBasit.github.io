import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[70vh] place-items-center pt-28 text-center">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Error 404 // route not found</p>
        <h1 className="t-1 mt-5">This page isn&apos;t in the system.</h1>
        <p className="lead mx-auto mt-5 max-w-md">The link may be old, or the page has moved. Try the project index or press ⌘K to search.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="btn btn-primary">Home</Link>
          <Link href="/projects/" className="btn btn-ghost">All projects</Link>
        </div>
      </div>
    </section>
  );
}
