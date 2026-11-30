import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

const description =
  "AI Society Vienna is the student society for artificial intelligence at WU Vienna (Vienna University of Economics and Business). Hands-on AI workshops, speaker nights and hackathons for students of all fields - in partnership with AI@Penn.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "AI Society Vienna - The AI Student Society at WU Vienna",
    template: "%s",
  },
  description,
  applicationName: site.name,
  keywords: [
    "AI Society Vienna",
    "AI student society Vienna",
    "AI club WU Vienna",
    "Wirtschaftsuniversität Wien KI",
    "artificial intelligence students Vienna",
    "AI hackathon Vienna",
    "AI workshops students Austria",
    "KI Verein Wien",
    "AI@Penn partnership",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    url: site.url,
    title: "AI Society Vienna - The AI Student Society at WU Vienna",
    description,
    locale: "en_US",
    images: ["/news/ai-penn-partnership.jpg"],
  },
  twitter: { card: "summary_large_image", title: "AI Society Vienna", description, images: ["/news/ai-penn-partnership.jpg"] },
  robots: { index: true, follow: true },
};

const organization = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "NGO"],
      "@id": `${site.url}/#organization`,
      name: site.name,
      alternateName: ["AI @ Society Vienna", "AI Society WU", "AI Society Vienna (WU)"],
      url: site.url,
      logo: `${site.url}/brand/profile.png`,
      image: `${site.url}/brand/profile.png`,
      description,
      email: site.email,
      foundingDate: String(site.foundedYear),
      legalName: site.legal.name,
      identifier: { "@type": "PropertyValue", propertyID: "ZVR", value: site.legal.zvr },
      address: {
        "@type": "PostalAddress",
        streetAddress: site.legal.address[0],
        postalCode: "1110",
        addressLocality: "Wien",
        addressCountry: "AT",
      },
      location: {
        "@type": "Place",
        name: "WU Vienna (Vienna University of Economics and Business)",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Welthandelsplatz 1",
          postalCode: "1020",
          addressLocality: "Wien",
          addressCountry: "AT",
        },
      },
      areaServed: "Vienna, Austria",
      knowsAbout: ["Artificial intelligence", "AI literacy", "Generative AI", "AI agents", "Vibe coding", "AI in business"],
      member: site.legal.board.map((m) => ({
        "@type": "OrganizationRole",
        roleName: m.role,
        member: { "@type": "Person", name: m.name },
      })),
      sameAs: [site.socials.instagram, site.socials.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // The font variables must live on <html>: Tailwind resolves its
    // --font-* theme tokens on :root, so variables set on <body> would be
    // undefined there and every font would silently fall back to the system.
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased">
        <JsonLd data={organization} />
        {children}
      </body>
    </html>
  );
}
