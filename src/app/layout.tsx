import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/lib/config";
import { OG_IMAGE, OG_LOCALE, SITE_NAME, SITE_URL } from "@/lib/seo";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

// Hindi (Devanagari) text: Inter and Plus Jakarta have no Devanagari glyphs, so without this
// phones fall back to whatever system font they have, with uneven weights and matras.
const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devanagari",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "Abhiraj Digital Innovation | Digital Applications & Mobile App Development",
    template: "%s | Abhiraj Digital Innovation",
  },
  description: siteConfig.description,
  // Always the production non-www origin, so canonical/OG URLs never fall back to localhost.
  metadataBase: new URL(SITE_URL),
  robots: {
    index: true,
    follow: true,
  },
  // Defaults for pages that set no openGraph of their own (pages that do use pageSeo()).
  openGraph: {
    siteName: SITE_NAME,
    locale: OG_LOCALE,
    type: "website",
    images: [OG_IMAGE],
  },
  // No page overrides `twitter`, so this large-image card applies site-wide.
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${notoDevanagari.variable} dark`}
    >
      <body className="bg-[#070B14] text-[#F8FAFC] min-h-screen flex flex-col font-sans selection:bg-blue-600 selection:text-white antialiased">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
