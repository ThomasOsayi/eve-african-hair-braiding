import type { Metadata } from "next";
import { Fraunces, Karla } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const karla = Karla({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Eve African Hair Braiding | Braids in Las Vegas, NV",
  description:
    "Knotless braids, boho braids, cornrows, twists and more on East Sahara Ave in Las Vegas. Gentle tension, clean parts, healthy hair. Call to book your appointment with Eve.",
  metadataBase: new URL(SITE.url),
  openGraph: {
    title: "Eve African Hair Braiding | Las Vegas",
    description:
      "Knotless, boho, cornrows, twists and more. Call to book with Eve.",
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
  },
};

// Local SEO: tells Google this is a hair salon at this address with this phone
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: SITE.name,
  telephone: SITE.phone,
  url: SITE.url,
  sameAs: [SITE.instagramUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: "610 E. Sahara Ave, Suite 12",
    addressLocality: "Las Vegas",
    addressRegion: "NV",
    postalCode: "89104",
    addressCountry: "US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${karla.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
