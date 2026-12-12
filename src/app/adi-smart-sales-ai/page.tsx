import Link from "next/link";
import { FileText } from "lucide-react";
import { ADI_APP, ADI_PAGES, adiPageMetadata } from "@/lib/adiSmartSales";

export const metadata = adiPageMetadata(
  ADI_APP.basePath,
  "Policies",
  "Privacy Policy, Terms of Service and User Data Deletion Instructions for ADI Smart Sales AI by Abhiraj Digital Innovation.",
);

const docs = [
  { ...ADI_PAGES.privacy, text: "What data the app handles from Messenger, Instagram and WhatsApp conversations and advertising insights, how AI is used, and your rights." },
  { ...ADI_PAGES.terms, text: "Permitted use, AI limitations, human oversight, account responsibilities and manual advertising authorisation." },
  { ...ADI_PAGES.deletion, text: "How to ask us to delete your data, how we verify requests, and what may need to be kept." },
];

export default function AdiSmartSalesPoliciesPage() {
  return (
    <div className="relative bg-grid-pattern py-10 sm:py-14">
      <div className="ambient-hero-glow" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
        <header className="space-y-4">
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-blue-400">{ADI_APP.operator}</p>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">{ADI_APP.name}</h1>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {ADI_APP.name} helps businesses manage customer conversations on Facebook Messenger, Instagram and WhatsApp Business, with AI-assisted replies, lead management and advertising insights. Advertising actions always need explicit human approval.
          </p>
        </header>
        <ul className="grid gap-4 sm:grid-cols-3">
          {docs.map((d) => (
            <li key={d.href}>
              <Link href={d.href} className="flex h-full flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition-colors hover:border-blue-500/60">
                <FileText className="h-5 w-5 text-blue-400" aria-hidden="true" />
                <span className="font-heading text-lg font-bold text-white">{d.label}</span>
                <span className="text-sm leading-6 text-slate-400">{d.text}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-sm text-slate-400">
          Contact: <a href={`mailto:${ADI_APP.email}`} className="text-blue-400 hover:text-blue-300">{ADI_APP.email}</a>
        </p>
      </div>
    </div>
  );
}
