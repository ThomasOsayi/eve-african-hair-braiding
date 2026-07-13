import { SITE } from "@/lib/site";

export default function Visit() {
  return (
    <section id="visit">
      <div className="visit">
        <div className="reveal">
          <p className="eyebrow">Visit The Shop</p>
          <h2>
            Right on <em>East Sahara.</em>
          </h2>
          <div className="visit-list">
            <div className="visit-row">
              <b>Address</b>
              <span>
                {SITE.address1}
                <br />
                {SITE.address2}
              </span>
            </div>
            <div className="visit-row">
              <b>Booking</b>
              <span>By phone only, directly with Eve</span>
            </div>
            <div className="visit-row">
              <b>Phone</b>
              <span>{SITE.phoneDisplay}</span>
            </div>
            <div className="visit-row">
              <b>Instagram</b>
              <span>@{SITE.instagram}</span>
            </div>
          </div>
        </div>
        <div className="map-card reveal">
          <div>
            <div className="pin">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h3>{SITE.name}</h3>
            <p>Suite 12 · plenty of parking off Sahara Ave</p>
            <a className="map-link" href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M7 17L17 7M17 7H8M17 7v9" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
