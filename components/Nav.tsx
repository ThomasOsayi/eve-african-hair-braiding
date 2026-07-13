"use client";

import { useEffect, useState } from "react";
import { TEL_HREF } from "@/lib/site";
import PhoneIcon from "./PhoneIcon";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav${scrolled ? " scrolled" : ""}`}>
      <a href="#top" className="wordmark">
        Eve <em>African Hair Braiding</em>
      </a>
      <div className="nav-links">
        <a href="#styles">Styles</a>
        <a href="#gallery">Gallery</a>
        <a href="#visit">Visit</a>
      </div>
      <a className="call-pill" href={TEL_HREF}>
        <PhoneIcon />
        Call to Book
      </a>
    </nav>
  );
}
