import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import StylesGrid from "@/components/StylesGrid";
import WhyEve from "@/components/WhyEve";
import Gallery from "@/components/Gallery";
import Visit from "@/components/Visit";
import FooterCta from "@/components/FooterCta";
import FloatingCall from "@/components/FloatingCall";
import Reveals from "@/components/Reveals";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <StylesGrid />
        <WhyEve />
        <Gallery />
        <Visit />
        <FooterCta />
      </main>
      <FloatingCall />
      <Reveals />
    </>
  );
}
