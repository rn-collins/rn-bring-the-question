import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

// Brand: the RN Selected Work lime look (app/brand.css on rn-selected-work, Dec 10, 2026). Playfair Display for titles,
// Inter for reading text, IBM Plex Mono for plaques and codes. latin-ext so the ʻokina and kahakō render.
const display = Playfair_Display({ variable: "--font-display", subsets: ["latin", "latin-ext"], weight: ["400", "800"], style: ["normal", "italic"] });
const text = Inter({ variable: "--font-text", subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "800"] });
const mono = IBM_Plex_Mono({ variable: "--font-mono", subsets: ["latin", "latin-ext"], weight: ["500"] });

const title = "RN Collins · Bring Me the Question";
const description = "Bring me the idea, the project or the problem. I’ll tell you how I’d make it. Research, strategy and building, and the first conversation is free.";
const ogImage = "https://rn-bring-the-question.vercel.app/og/bring-the-question-2026-12-10.png";
const ogAlt = "Bring me the question. RN Collins: research, strategy, building. Bring a defined problem, an unfinished idea, a decision or a stuck point. The first conversation is free.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rn-bring-the-question.vercel.app"),
  title,
  description,
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
    // Declaring `icons` at all opts out of Next's file-convention detection, so
    // app/apple-icon.png was being generated and served and never linked.
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    siteName: "RN Collins",
    images: [{ url: ogImage, width: 1200, height: 630, alt: ogAlt }],
  },
  twitter: { card: "summary_large_image", title, description, images: [{ url: ogImage, width: 1200, height: 630, alt: ogAlt }] },
  robots: { index: true, follow: true },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": ["Person", "ProfessionalService"],
  name: "RN Collins",
  jobTitle: "Neuroscientist, builder and knowledge content creator",
  description,
  url: "https://rn-bring-the-question.vercel.app",
  image: "https://rn-bring-the-question.vercel.app/rn-collins-portrait.png",
  sameAs: ["https://www.instagram.com/rn_collins/", "https://www.linkedin.com/in/rn-collins/", "https://rn-selected-work.vercel.app", "https://rn-selected-work.vercel.app/links"],
  areaServed: "Worldwide",
  address: { "@type": "PostalAddress", addressLocality: "Honolulu", addressRegion: "HI", addressCountry: "US" },
  knowsAbout: ["qualitative research", "neuroscience", "law", "technology", "strategy", "systems design", "writing", "implementation"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        {children}
      </body>
    </html>
  );
}
