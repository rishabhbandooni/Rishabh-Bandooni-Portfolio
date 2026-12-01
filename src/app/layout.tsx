import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/site";
import { SITE_URL } from "@/lib/url";
import { THEME_SCRIPT } from "@/lib/theme";
import { Header } from "@/components/Header";
import { BackToTop } from "@/components/BackToTop";

// One variable font file for every heading weight, so the first screen waits on a single download
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });
// Labels only, never in the first screen's headline: load it without competing with the headline font
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex", display: "swap", preload: false });

const title = `${profile.name}: ${profile.role}`;
const description = "Senior frontend engineer in Delhi NCR with 5+ years of React, Next.js and TypeScript. Case studies on PetuFit, LearnIT and Saanjali's Universe: the decisions, what they cost, and how to check them.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s · ${profile.name}` },
  description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  keywords: ["Rishabh Bandooni", "Senior Frontend Engineer", "Frontend Developer", "React", "Next.js", "TypeScript", "Delhi NCR", "Portfolio"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    locale: "en_IN",
    title,
    description: "Three products, the decisions behind them, and how to check them yourself.",
    images: [{
      // Serve the original card at a direct URL without a generated query string.
      url: "/opengraph-image.png",
      type: "image/png",
      width: 1200,
      height: 630,
      alt: "Rishabh Bandooni, Senior Frontend Engineer: I build interfaces people use every day. Screenshots of PetuFit and LearnIT.",
    }],
  },
  twitter: { card: "summary_large_image", title, description: "Three products, the decisions behind them, and how to check them yourself." },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f6f3" },
    { media: "(prefers-color-scheme: dark)", color: "#14170f" },
  ],
};

// Structured data so search engines know who the site is about
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: SITE_URL,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressRegion: "Delhi NCR", addressCountry: "IN" },
  sameAs: [profile.links.github, profile.links.linkedin],
  knowsAbout: ["React", "Next.js", "TypeScript", "Frontend performance", "Accessibility"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${hanken.variable} ${plex.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body data-w="home" suppressHydrationWarning>
        <a href="#main" className="skip">Skip to content</a>
        <Header name={profile.name} />
        {children}
        <BackToTop />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
