import Image from "next/image";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import {
  GALLERY,
  HERO,
  INTRO,
  PHOTOS,
  SERVICES,
  SERVICES_NOTE,
  SITE,
  TEL,
  TEL2,
  SMS,
  SMS2,
  VISIT,
} from "@/lib/content";

export default function Home() {
  const year = new Date().getFullYear();

  return (
    <>
      <Header />

      <main>
        {/* ---------- Hero ---------- */}
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="label hero-kicker">{HERO.kicker}</p>
            <h1 className="hero-title">
              {HERO.title.map((line, i) => (
                <span className="line" key={i} style={{ ["--i" as string]: i }}>
                  <span>{i === 1 ? <em>{line}</em> : line}</span>
                </span>
              ))}
            </h1>
            <p className="hero-body">{HERO.body}</p>
            <div className="hero-actions">
              <a className="btn" href={TEL}>
                Call to book
              </a>
              <a className="btn btn-line" href={SMS}>
                Text to book
              </a>
              <p className="hero-phones">
                <a href={TEL}>{SITE.phoneDisplay}</a>
                <span aria-hidden="true">/</span>
                <a href={TEL2}>{SITE.phone2Display}</a>
              </p>
            </div>
          </div>

          <figure className="hero-main">
            <div className="hero-main-frame">
              <Image
                src={PHOTOS.bohoHoney.src}
                alt={PHOTOS.bohoHoney.alt}
                fill
                priority
                quality={85}
                sizes="(max-width: 999px) 100vw, 680px"
                style={{ objectPosition: PHOTOS.bohoHoney.pos }}
              />
            </div>
            <figcaption>Boho knotless braids, honey blonde</figcaption>
            <p className="hero-sticker" aria-hidden="true">
              women, men
              <br />& kids
            </p>
            <figure className="hero-inset" data-reveal="clip">
              <div>
                <Image
                  src={PHOTOS.springTwists.src}
                  alt={PHOTOS.springTwists.alt}
                  fill
                  quality={85}
                  sizes="240px"
                  style={{ objectPosition: PHOTOS.springTwists.pos }}
                />
              </div>
            </figure>
          </figure>

        </section>

        {/* ---------- Styles band ---------- */}
        <section className="band" aria-label="Styles Eve braids">
          <p className="band-list" data-reveal>
            {SERVICES.map((s, i) => (
              <span key={s.name}>
                <a href="#menu">{s.name}</a>
                {i < SERVICES.length - 1 && <i aria-hidden="true"> · </i>}
              </span>
            ))}
          </p>
        </section>

        {/* ---------- Intro ---------- */}
        <section className="intro">
          <div className="intro-panel" data-reveal>
            <p className="intro-text">{INTRO.text}</p>
            <p className="intro-sign">{INTRO.sign}</p>
          </div>
          <figure className="intro-photo" data-reveal="clip">
            <div>
              <Image
                src={PHOTOS.bohoBack.src}
                alt={PHOTOS.bohoBack.alt}
                fill
                quality={85}
                sizes="(max-width: 899px) 70vw, 380px"
              />
            </div>
          </figure>
        </section>

        {/* ---------- Styles menu ---------- */}
        <section className="menu" id="menu">
          <div className="menu-head" data-reveal>
            <h2>
              The <em>styles</em>
            </h2>
            <p>{SERVICES_NOTE}</p>
          </div>
          <ul className="menu-list">
            {SERVICES.map((s) => (
              <li key={s.name} data-reveal>
                <a className="menu-row" href={TEL}>
                  <span className="menu-name">{s.name}</span>
                  <span className="menu-note">{s.note}</span>
                  <span className="menu-ask">Call for a quote</span>
                  <span className="menu-thumb">
                    <Image
                      src={s.photo.src}
                      alt={s.photo.alt}
                      fill
                      quality={85}
                      sizes="120px"
                      style={{ objectPosition: s.photo.pos }}
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Work ---------- */}
        <div className="work-wrap">
        <section className="work" id="work">
          <div className="work-head" data-reveal>
            <h2>
              From <em>the chair</em>
            </h2>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
              More on Instagram, @{SITE.instagram}
            </a>
          </div>
          <div className="work-grid">
            {GALLERY.map((ph) => (
              <figure key={ph.src} data-reveal>
                <Image
                  src={ph.src}
                  alt={ph.alt}
                  width={ph.w}
                  height={ph.h}
                  quality={85}
                  sizes="(max-width: 899px) 50vw, 33vw"
                />
                <figcaption>{ph.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        </div>

        {/* ---------- Visit ---------- */}
        <section className="visit" id="book">
          <figure className="visit-photo" data-reveal="clip">
            <div>
              <Image
                src={VISIT.photo.src}
                alt={VISIT.photo.alt}
                fill
                quality={85}
                sizes="(max-width: 899px) 100vw, 46vw"
              />
            </div>
          </figure>
          <div className="visit-copy" data-reveal>
            <p className="label">Book</p>
            <h2 className="visit-street">
              Call or text
              <br />
              <em>to book.</em>
            </h2>
            <p className="visit-city">Tell Eve the style you want and she will give you a time.</p>
            <dl className="visit-list">
              {VISIT.rows.map((r) => (
                <div key={r.label}>
                  <dt>{r.label}</dt>
                  <dd>{r.value}</dd>
                </div>
              ))}
              <div>
                <dt>Phone</dt>
                <dd className="visit-phones">
                  <span>
                    {SITE.phoneDisplay}
                    <a href={TEL}>Call</a>
                    <a href={SMS}>Text</a>
                  </span>
                  <span>
                    {SITE.phone2Display}
                    <a href={TEL2}>Call</a>
                    <a href={SMS2}>Text</a>
                  </span>
                </dd>
              </div>
              <div>
                <dt>Instagram</dt>
                <dd>
                  <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
                    @{SITE.instagram}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="foot">
        <div className="foot-call" data-reveal>
          <p className="label">Call or text to book</p>
          <a className="foot-phone" href={TEL}>
            {SITE.phoneDisplay}
          </a>
          <p className="foot-alt">
            <a href={SMS}>Text this number</a>
            <span aria-hidden="true"> · </span>
            or <a href={TEL2}>{SITE.phone2Display}</a>
          </p>
        </div>
        <p className="foot-mark" aria-hidden="true">
          <span>Eve African</span>
          <span>
            <em>Hair Braiding</em>
          </span>
        </p>
        <div className="foot-small">
          <span>
            © {year} {SITE.name}
          </span>
          <span>
            {SITE.area} · By appointment only
          </span>
          <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
            @{SITE.instagram}
          </a>
        </div>
      </footer>

      <div className="callbar">
        <a href={TEL}>Call to book</a>
        <a href={SMS}>Text to book</a>
      </div>

      <Reveal />
    </>
  );
}
