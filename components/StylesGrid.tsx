import Image from "next/image";
import { TEL_HREF } from "@/lib/site";

// Swap the src values for Eve's own photos when you have them
// (drop files in /public/styles/ and use src="/styles/knotless.jpg")
const CARDS = [
  {
    tag: "Most Requested",
    name: "Knotless Braids",
    src: "https://images.unsplash.com/photo-1614173968962-0e61c5ed196f?w=800&h=1000&fit=crop&q=80",
    alt: "Knotless braids",
  },
  {
    tag: "With Curls",
    name: "Boho Braids",
    src: "https://images.unsplash.com/photo-1634734162663-6ff483efd839?w=800&h=1000&fit=crop&q=80",
    alt: "Long boho braids",
  },
  {
    tag: "Clean Parts",
    name: "Cornrows & Stitch",
    src: "https://images.unsplash.com/photo-1594254773847-9fce26e950bc?w=800&h=1000&fit=crop&q=80",
    alt: "Braided crown with clean parts",
  },
  {
    tag: "Light & Soft",
    name: "Passion Twists",
    src: "https://images.unsplash.com/photo-1592328906746-0a3ca0bde253?w=800&h=1000&fit=crop&q=80",
    alt: "Close-up of twist texture",
  },
  {
    tag: "The Classic",
    name: "Box Braids",
    src: "https://images.unsplash.com/photo-1617394288063-3f14a74bd83f?w=800&h=1000&fit=crop&q=80",
    alt: "Classic long box braids, back view",
  },
  {
    tag: "Fresh Fades Welcome",
    name: "Men's Braids",
    src: "https://images.unsplash.com/photo-1617394245839-76ee06b7f821?w=800&h=1000&fit=crop&q=80",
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
