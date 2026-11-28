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
    "Knotless, box, boho and stitch braids, twists and cornrows for women, men and kids in Las Vegas. By appointment only. Call or text Eve to book.",
  metadataBase: new URL(base),
  openGraph: {
    title: "Eve African Hair Braiding | Las Vegas",
    description: "African hair braiding in Las Vegas, by appointment. Call or text Eve to book.",
    url: base,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: ["/images/boho-knotless-honey.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#1f5a4b" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: SITE.name,
  telephone: SITE.phone,
  url: base,
  image: `${base}/images/boho-knotless-honey.jpg`,
  sameAs: [SITE.instagramUrl],
  areaServed: "Las Vegas, NV",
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
