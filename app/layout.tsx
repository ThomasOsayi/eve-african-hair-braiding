import type { Metadata, Viewport } from "next";
import { Newsreader, Hanken_Grotesk, Nothing_You_Could_Do } from "next/font/google";
import { SITE } from "@/lib/content";
import "./globals.css";

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-serif",
});

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

const hand = Nothing_You_Could_Do({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hand",
});

const base = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : SITE.url;

export const metadata: Metadata = {
  title: "Eve African Hair Braiding | Braids in Las Vegas, NV",
  description:
    "Knotless, box, boho and stitch braids, twists and cornrows for women, men and kids on East Sahara Ave, Las Vegas. By appointment. Call Eve to book.",
  metadataBase: new URL(base),
  openGraph: {
    title: "Eve African Hair Braiding | Las Vegas",
    description: "African hair braiding on East Sahara, by appointment. Call Eve to book.",
    url: base,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: ["/images/lavender-ponytail.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#f2ece4" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: SITE.name,
  telephone: SITE.phone,
  url: base,
  image: `${base}/images/lavender-ponytail.jpg`,
  sameAs: [SITE.instagramUrl],
  areaServed: "Las Vegas, NV",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.street,
    addressLocality: "Las Vegas",
    addressRegion: "NV",
    postalCode: "89104",
    addressCountry: "US",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${hand.variable}`}>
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
