import Image from "next/image";
import { TEL_HREF } from "@/lib/site";

// Eve's real work, served from /public/work/
const CARDS = [
  {
    tag: "Most Requested",
    name: "Knotless Braids",
    src: "/work/11-knotless-braids-classic.png",
    alt: "Knotless braids",
  },
  {
    tag: "With Curls",
    name: "Boho Braids",
    src: "/work/06-boho-knotless-braids.png",
    alt: "Long boho braids",
  },
  {
    tag: "Clean Parts",
    name: "Cornrows & Stitch",
    src: "/work/05-stitch-braids-with-curls.png",
    alt: "Braided crown with clean parts",
  },
  {
    tag: "Light & Soft",
    name: "Passion Twists",
    src: "/work/10-passion-twists-bob-burgundy.png",
    alt: "Close-up of twist texture",
  },
  {
    tag: "The Classic",
    name: "Box Braids",
    src: "/work/13-knotless-burgundy-boho-ends.png",
    alt: "Classic long box braids, back view",
  },
  {
    tag: "Fresh Fades Welcome",
    name: "Men's Braids",
    src: "/work/16-mens-stitch-cornrows.png",
    alt: "Cornrows braided back",
  },
];

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M7 17L17 7M17 7H8M17 7v9" />
    </svg>
  );
}

export default function StylesGrid() {
  return (
    <section id="styles">
      <div className="sec-head reveal">
        <div>
          <p className="eyebrow">The Styles</p>
          <h2>
            Pick your style, <em>then call Eve.</em>
          </h2>
        </div>
        <p>
          Every style is priced by length, size, and hair. Call and Eve will
          quote you directly and lock in your time.
        </p>
      </div>
      <div className="styles-grid">
        {CARDS.map((c) => (
          <a className="style-card reveal" href={TEL_HREF} key={c.name}>
            <div className="ph" />
            <Image
              src={c.src}
              alt={c.alt}
              fill
              sizes="(max-width: 560px) 90vw, (max-width: 920px) 45vw, 30vw"
              style={{ objectFit: "cover" }}
            />
            <div className="style-meta">
              <div>
                <small>{c.tag}</small>
                <h3>{c.name}</h3>
              </div>
              <span className="go">
                <Arrow />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
