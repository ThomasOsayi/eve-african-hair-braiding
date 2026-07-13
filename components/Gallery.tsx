import Image from "next/image";
import { SITE } from "@/lib/site";

// Replace with Eve's real work: drop her photos in /public/gallery/
// and change these to { src: "/gallery/01.jpg", alt: "..." }
const TILES = [
  { src: "https://images.unsplash.com/photo-1530021217077-d6060dadeacc?w=600&h=800&fit=crop&q=80", alt: "Long box braids" },
  { src: "https://images.unsplash.com/photo-1634734162663-6ff483efd839?w=600&h=900&fit=crop&q=80", alt: "Long braids styled down" },
  { src: "https://images.unsplash.com/photo-1594254773847-9fce26e950bc?w=600&h=800&fit=crop&q=80", alt: "Braided crown detail" },
  { src: "https://images.unsplash.com/photo-1606416132922-22ab37c1231e?w=600&h=800&fit=crop&q=80", alt: "Braids styled with headwrap" },
  { src: "https://images.unsplash.com/photo-1592328906746-0a3ca0bde253?w=600&h=800&fit=crop&q=80", alt: "Braid texture close-up" },
  { src: "https://images.unsplash.com/photo-1614173968962-0e61c5ed196f?w=600&h=800&fit=crop&q=80", alt: "Knotless braids portrait" },
  { src: "https://images.unsplash.com/photo-1631955081622-fb57ae4cb686?w=600&h=900&fit=crop&q=80", alt: "Braids outdoors" },
  { src: "https://images.unsplash.com/photo-1617394288063-3f14a74bd83f?w=600&h=800&fit=crop&q=80", alt: "Box braids back view" },
];

export default function Gallery() {
  return (
    <section id="gallery">
      <div className="sec-head reveal">
        <div>
          <p className="eyebrow">Recent Work</p>
          <h2>
            Straight from <em>the chair.</em>
          </h2>
        </div>
        <p>
          A few of the 1,100+ sets Eve has shared. See something you like?
          Screenshot it and mention it when you call.
        </p>
      </div>
      <div className="gallery-grid">
        {TILES.map((t, i) => (
          <div className="g-tile reveal" key={i}>
            <div className="ph" />
            <Image
              src={t.src}
              alt={t.alt}
              fill
              sizes="(max-width: 820px) 45vw, 24vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        ))}
      </div>
      <p className="g-note reveal">
        Follow the full portfolio on Instagram at{" "}
        <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
          @{SITE.instagram}
        </a>
      </p>
    </section>
  );
}
