import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

/**
 * Shared facts for the ADI Smart Sales AI policy pages.
 *
 * Only put confirmed facts here. Anything the owner has not yet confirmed is
 * shown on the pages with the <Pending> marker (see AdiLegalLayout) so it
 * cannot be mistaken for a final commitment. Never put Meta App Secrets,
 * access tokens or other credentials in this file or anywhere in this repo.
 */
export const ADI_APP = {
  name: "ADI Smart Sales AI",
  operator: "Abhiraj Digital Innovation",
  country: "India",
  location: "Baloda Bazar, Chhattisgarh, India",
  grievanceOfficer: "Dr. Arvind Kumar Tandon",
  grievanceOfficerTitle: "Proprietor & Grievance Officer",
  /** Owner-approved service levels for privacy and deletion requests. */
  acknowledgeWithin: "3 working days",
  completeDeletionWithin: "30 calendar days",
  email: "abhirajdigitalinnovation@gmail.com",
  basePath: "/adi-smart-sales-ai",
  /** Shown as "Last updated" on all three pages. Update whenever a policy changes. */
  lastUpdated: "12 December 2026",
} as const;

export const ADI_PAGES = {
  privacy: { href: `${ADI_APP.basePath}/privacy-policy`, label: "Privacy Policy" },
  terms: { href: `${ADI_APP.basePath}/terms`, label: "Terms of Service" },
  deletion: { href: `${ADI_APP.basePath}/data-deletion`, label: "User Data Deletion" },
} as const;

/**
 * Canonical + Open Graph metadata for these pages. They are public and indexable
 * (Meta's crawler must reach them) but are not in the sitemap list in seo.ts.
 * The share image path matches public/og-image.jpg from the share-preview work.
 */
export function adiPageMetadata(path: string, title: string, description: string): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title: { absolute: `${title} | ${ADI_APP.name}` },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${ADI_APP.name}`,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `${ADI_APP.name} by ${ADI_APP.operator}` }],
    },
  };
}
