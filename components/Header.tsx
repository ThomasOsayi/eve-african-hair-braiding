"use client";

import { useEffect, useState } from "react";
import { NAV, SITE, TEL, TEL2 } from "@/lib/content";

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
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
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
        Call {SITE.phoneDisplay}
      </a>

      <button
        className="hdr-toggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Close" : "Menu"}
      </button>

      <div id="mobile-menu" className="hdr-sheet" hidden={!open}>
        {NAV.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
        <div className="hdr-sheet-call">
          <a href={TEL}>{SITE.phoneDisplay}</a>
          <a href={TEL2}>{SITE.phone2Display}</a>
        </div>
      </div>
    </header>
  );
}
