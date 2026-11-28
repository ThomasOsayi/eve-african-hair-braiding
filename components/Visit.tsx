import { SITE, TEL_HREF } from "@/lib/site";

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
                <em className="appt-only">By appointment only</em>
                <br />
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
              <span>
                <a href={TEL_HREF}>{SITE.phoneDisplay}</a>
                <br />
                <a href={`tel:${SITE.phone2}`}>{SITE.phone2Display}</a>
              </span>
            </div>
            <div className="visit-row">
              <b>Instagram</b>
              <span>@{SITE.instagram}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
