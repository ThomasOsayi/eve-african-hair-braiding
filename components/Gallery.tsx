import Image from "next/image";
import { SITE } from "@/lib/site";

// Eve's real work, served from /public/work/
const TILES = [
  { src: "/work/01-cornrows-updo-silver.png", alt: "Silver stitch cornrows styled into an updo" },
  { src: "/work/02-rope-twists-honey-ombre.png", alt: "Long rope twists with honey ombre ends" },
  { src: "/work/03-braided-mohawk-burgundy-curls.png", alt: "Braided mohawk with burgundy curls" },
  { src: "/work/14-jumbo-braids-updo-blonde.png", alt: "Jumbo feed-in braids with blonde blend" },
  { src: "/work/09-boho-knotless-back.png", alt: "Boho knotless braids, back view" },
  { src: "/work/08-kids-braids-beads.png", alt: "Kids knotless braids with beads" },
  { src: "/work/04-mens-freestyle-braids.png", alt: "Men's freestyle stitch braids" },
  { src: "/work/12-braided-bob.png", alt: "Braided bob" },
  { src: "/work/07-twist-mohawk-caramel.png", alt: "Twist mohawk with caramel curly ends" },
  { src: "/work/11-knotless-braids-classic.png", alt: "Classic knotless braids" },
  { src: "/work/15-mens-cornrows-back.png", alt: "Men's straight-back cornrows" },
  { src: "/work/05-stitch-braids-with-curls.png", alt: "Stitch braids with curls" },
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
