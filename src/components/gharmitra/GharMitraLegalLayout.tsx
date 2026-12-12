import Link from "next/link";
import { ArrowLeft, FileText, Mail } from "lucide-react";
import type { ReactNode } from "react";

export type LegalSection = {
  title: string;
  hindiTitle: string;
  children: ReactNode;
};

type Props = {
  eyebrow: string;
  title: string;
  hindiTitle: string;
  description: string;
  sections: LegalSection[];
};

export function GharMitraLegalLayout({
  eyebrow,
  title,
  hindiTitle,
  description,
  sections,
}: Props) {
  return (
    <div className="relative min-h-screen bg-grid-pattern py-10 sm:py-14">
      <div className="ambient-hero-glow" aria-hidden="true" />
      <main className="relative z-10 mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
          <Link href="/" className="transition-colors hover:text-blue-400">ABHIRAJ DIGITAL INNOVATION</Link>
          <span>/</span>
          <Link href="/gharmitra" className="transition-colors hover:text-emerald-400">GHARMITRA</Link>
          <span>/</span>
          <span className="text-emerald-400">{eyebrow}</span>
        </nav>

        <header className="space-y-5 rounded-3xl border border-emerald-800/50 bg-slate-900/80 p-6 shadow-2xl sm:p-10">
          <div className="flex items-center gap-3 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>GharMitra Legal Draft • मसौदा</span>
          </div>
          <div className="space-y-2">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">{title}</h1>
            <p lang="hi" className="text-xl font-semibold text-emerald-400">{hindiTitle}</p>
          </div>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">{description}</p>
          <div className="rounded-2xl border border-amber-500/40 bg-amber-950/30 p-4 text-xs leading-relaxed text-amber-100 sm:text-sm">
            <strong>Draft notice / मसौदा सूचना:</strong> This page is a working legal draft pending authorized owner review and confirmation against actual GharMitra application behaviour. Features not confirmed as live must not be treated as available or guaranteed. / यह पृष्ठ अधिकृत स्वामी की समीक्षा और वास्तविक ऐप व्यवहार की पुष्टि तक कार्यशील मसौदा है।
          </div>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link href="/gharmitra" className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 font-semibold text-slate-200 transition-colors hover:border-emerald-500/60 hover:text-white">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to GharMitra
            </Link>
            <a href="mailto:abhirajdigitalinnovation@gmail.com" className="inline-flex items-center gap-2 rounded-xl border border-emerald-700/60 bg-emerald-950/50 px-4 py-2.5 font-semibold text-emerald-200 transition-colors hover:bg-emerald-900/60">
              <Mail className="h-4 w-4" aria-hidden="true" /> Contact / संपर्क
            </a>
          </div>
        </header>

        <div className="space-y-5">
          {sections.map((section) => (
            <section key={section.title} className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 sm:p-7">
              <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">{section.title}</h2>
              <p lang="hi" className="text-sm font-semibold text-emerald-400">{section.hindiTitle}</p>
              <div className="space-y-3 text-sm leading-7 text-slate-300">{section.children}</div>
            </section>
          ))}
        </div>

        <footer className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5 text-sm leading-relaxed text-slate-400">
          <p><strong className="text-slate-200">Official contact / आधिकारिक संपर्क:</strong> <a className="text-emerald-400 hover:text-emerald-300" href="mailto:abhirajdigitalinnovation@gmail.com">abhirajdigitalinnovation@gmail.com</a></p>
          <p className="mt-2">Never send passwords, OTPs, full PAN, Aadhaar numbers or copies, or bank details by email, even if someone asks for them.</p>
          <p className="mt-2" lang="hi">ईमेल से पासवर्ड, OTP, पूरा PAN, आधार नंबर या उसकी प्रति, या बैंक विवरण कभी न भेजें, भले ही कोई इनकी माँग करे।</p>
        </footer>
      </main>
    </div>
  );
}

export function LegalParagraph({ children }: { children: ReactNode }) {
  return <p>{children}</p>;
}

export function LegalList({ items }: { items: ReactNode[] }) {
  return <ul className="list-disc space-y-1 pl-5">{items.map((item, index) => <li key={index}>{item}</li>)}</ul>;
}
