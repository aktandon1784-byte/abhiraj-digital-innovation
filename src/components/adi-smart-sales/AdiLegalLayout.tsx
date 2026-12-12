import Link from "next/link";
import { FileText, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { ADI_APP, ADI_PAGES } from "@/lib/adiSmartSales";

export type AdiSection = {
  id: string;
  title: string;
  children: ReactNode;
};

type Props = {
  current: keyof typeof ADI_PAGES;
  title: string;
  intro: ReactNode;
  sections: AdiSection[];
};

export function AdiLegalLayout({ current, title, intro, sections }: Props) {
  return (
    <div className="relative bg-grid-pattern py-10 sm:py-14">
      <div className="ambient-hero-glow" aria-hidden="true" />
      <article className="relative z-10 mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
          <Link href="/" className="transition-colors hover:text-blue-400">HOME</Link>
          <span aria-hidden="true">/</span>
          <Link href={ADI_APP.basePath} className="transition-colors hover:text-blue-400">ADI SMART SALES AI</Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-blue-400" aria-current="page">{ADI_PAGES[current].label.toUpperCase()}</span>
        </nav>

        <header className="space-y-5 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl sm:p-10">
          <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-blue-400">
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>{ADI_APP.name} • Legal</span>
          </div>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">{title}</h1>
          <p className="text-xs font-mono text-slate-400">
            Last updated: {ADI_APP.lastUpdated} • Operated by {ADI_APP.operator}, {ADI_APP.country}
          </p>
          <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-slate-300 sm:text-base">{intro}</div>
          <DocSwitcher current={current} />
        </header>

        <nav aria-label="On this page" className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5 sm:p-6">
          <h2 className="mb-3 text-xs font-mono font-semibold uppercase tracking-wider text-slate-300">On this page</h2>
          <ol className="grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-slate-400 underline-offset-4 transition-colors hover:text-blue-300 hover:underline">{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-5">
          {sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-24 space-y-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-7">
              <h2 id={`${s.id}-h`} className="font-heading text-xl font-bold text-white sm:text-2xl">{s.title}</h2>
              <div className="space-y-3 text-[15px] leading-7 text-slate-300">{s.children}</div>
            </section>
          ))}
        </div>

        <footer className="space-y-2 rounded-2xl border border-slate-800 bg-slate-950/80 p-5 text-sm leading-relaxed text-slate-400">
          <p>
            <strong className="text-slate-200">Contact:</strong> {ADI_APP.operator}, {ADI_APP.country} • <Email />
          </p>
          <p>Never send passwords, one-time codes, access tokens, app secrets, bank details or copies of government ID by email, even if someone asks for them.</p>
        </footer>
      </article>
    </div>
  );
}

function DocSwitcher({ current }: { current: keyof typeof ADI_PAGES }) {
  return (
    <ul className="flex flex-wrap gap-2 text-sm" aria-label={`${ADI_APP.name} policies`}>
      {(Object.keys(ADI_PAGES) as (keyof typeof ADI_PAGES)[]).map((key) => (
        <li key={key}>
          <Link
            href={ADI_PAGES[key].href}
            aria-current={key === current ? "page" : undefined}
            className={
              key === current
                ? "inline-flex rounded-xl border border-blue-500/60 bg-blue-950/60 px-3.5 py-2 font-semibold text-blue-100"
                : "inline-flex rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 font-semibold text-slate-300 transition-colors hover:border-blue-500/60 hover:text-white"
            }
          >
            {ADI_PAGES[key].label}
          </Link>
        </li>
      ))}
      <li>
        <a href={`mailto:${ADI_APP.email}`} className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 font-semibold text-slate-300 transition-colors hover:border-blue-500/60 hover:text-white">
          <Mail className="h-4 w-4" aria-hidden="true" /> Email us
        </a>
      </li>
    </ul>
  );
}

export function Email({ subject }: { subject?: string }) {
  const href = subject ? `mailto:${ADI_APP.email}?subject=${encodeURIComponent(subject)}` : `mailto:${ADI_APP.email}`;
  return <a href={href} className="break-all font-medium text-blue-400 underline-offset-4 hover:text-blue-300 hover:underline">{ADI_APP.email}</a>;
}

export function P({ children }: { children: ReactNode }) {
  return <p>{children}</p>;
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="pt-1 font-heading text-base font-semibold text-slate-100">{children}</h3>;
}

export function UL({ items }: { items: ReactNode[] }) {
  return <ul className="list-disc space-y-1.5 pl-5 marker:text-blue-400">{items.map((item, i) => <li key={i}>{item}</li>)}</ul>;
}

export function OL({ items }: { items: ReactNode[] }) {
  return <ol className="list-decimal space-y-1.5 pl-5 marker:text-blue-400">{items.map((item, i) => <li key={i}>{item}</li>)}</ol>;
}

export function B({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-slate-100">{children}</strong>;
}

/**
 * Marks a detail the owner has not confirmed yet. Search the codebase for
 * "<Pending" to find every open item; replace each with the confirmed text
 * before relying on the page in production or in Meta App Review.
 */
export function Pending({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md border border-amber-500/40 bg-amber-950/40 px-1.5 py-0.5 text-[13px] font-medium text-amber-100">
      To be confirmed: {children}
    </span>
  );
}
