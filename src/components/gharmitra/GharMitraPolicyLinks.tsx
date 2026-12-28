import Link from "next/link";

export function GharMitraPolicyLinks() {
  const links = [
    ["/gharmitra/privacy-policy", "Privacy Policy", "गोपनीयता नीति"],
    ["/gharmitra/data-retention-policy", "Data Retention Policy", "डेटा रखने की नीति"],
    ["/gharmitra/account-deletion", "Account Deletion Policy", "खाता हटाने की नीति"],
    ["/gharmitra/refund-and-cancellation", "Refund and Cancellation Policy", "रिफंड और रद्दीकरण नीति"],
    ["/gharmitra/terms", "Terms & Conditions", "नियम और शर्तें"],
  ];

  return (
    <nav aria-label="GharMitra policies" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {links.map(([url, title, hindi]) => (
        <Link key={url} href={url} className="rounded-xl border border-slate-700 bg-slate-950/80 p-4 text-sm font-semibold text-slate-200 transition-colors hover:border-emerald-500/60 hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-emerald-400">
          {title}<br /><span lang="hi" className="text-xs font-normal text-slate-400">{hindi}</span>
        </Link>
      ))}
    </nav>
  );
}
