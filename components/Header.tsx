"use client";

import { useEffect, useState } from "react";
import { NAV, SITE, SMS, SMS2, TEL, TEL2 } from "@/lib/content";

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`hdr${solid ? " is-solid" : ""}${open ? " is-open" : ""}`}>
        <a href="#top" className="hdr-mark" onClick={() => setOpen(false)}>
          <span className="hdr-eve">Eve</span>
          <span className="hdr-sub">African Hair Braiding</span>
        </a>

        <nav className="hdr-nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>

        <a className="hdr-call" href={TEL}>
          Call or text {SITE.phoneDisplay}
        </a>

        <button
          className="hdr-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="hdr-toggle-bars" aria-hidden="true" />
          {open ? "Close" : "Menu"}
        </button>
      </header>

      {/* Lives outside the header: the header's backdrop-filter would
          otherwise trap this fixed sheet inside the header bar. */}
      <div id="mobile-menu" className={`sheet${open ? " is-open" : ""}`} aria-hidden={!open}>
        <nav className="sheet-nav" aria-label="Mobile">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="sheet-call">
          <p className="label">Call or text to book</p>
          {[
            [SITE.phoneDisplay, TEL, SMS],
            [SITE.phone2Display, TEL2, SMS2],
          ].map(([num, tel, sms]) => (
            <div className="sheet-num" key={num}>
              <span>{num}</span>
              <a href={tel} tabIndex={open ? 0 : -1}>
                Call
              </a>
              <a href={sms} tabIndex={open ? 0 : -1}>
                Text
              </a>
            </div>
          ))}
          <p className="sheet-addr">{SITE.area} · By appointment only</p>
        </div>
      </div>
    </>
  );
}
