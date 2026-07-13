import { SITE, TEL_HREF } from "@/lib/site";

export default function FooterCta() {
  return (
    <footer className="foot-cta">
      <p className="eyebrow reveal">Ready When You Are</p>
      <h2 className="reveal">
        Chairs fill up fast. <em>Call now</em> and get your spot.
      </h2>
      <a className="big-phone reveal" href={TEL_HREF}>
        {SITE.phoneDisplay}
      </a>
      <p className="tap reveal">Tap to call on mobile · Booking by phone only</p>
      <div className="foot-bottom">
        <span>
          © {new Date().getFullYear()} {SITE.name} · Las Vegas, NV
        </span>
        <span>
          {SITE.address1} ·{" "}
          <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
            @{SITE.instagram}
          </a>
        </span>
      </div>
    </footer>
  );
}
