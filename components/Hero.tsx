"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE, TEL_HREF } from "@/lib/site";
import PhoneIcon from "./PhoneIcon";

gsap.registerPlugin(ScrollTrigger);

// Headline pre-split into words so GSAP can animate each one rising in.
// em: true renders the word in italic plum.
const WORDS: { t: string; em?: boolean }[] = [
  { t: "Braids" },
  { t: "done" },
  { t: "right,", em: true },
  { t: "hair" },
  { t: "kept" },
  { t: "healthy.", em: true },
];

export default function Hero() {
  const scope = useRef<HTMLElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero .w > span", {
        yPercent: 110,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.07,
        delay: 0.15,
      });
      gsap.fromTo(
        "[data-parallax]",
        { y: -30 },
        {
          y: 30,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, scope);

    return () => ctx.revert();
  }, []);

  return (
    <header className="hero" id="top" ref={scope}>
      <div className="hero-copy">
        <p className="eyebrow">Las Vegas · Booking by phone</p>
        <h1>
          {WORDS.map((w, i) => (
            <span className="w" key={i}>
              <span>{w.em ? <em>{w.t}</em> : w.t}</span>
              {"\u00A0"}
            </span>
          ))}
        </h1>
        <p className="hero-sub">
          Knotless, boho, cornrows, twists and more. Every set is braided by
          Eve with gentle tension, clean parts, and care that protects your
          natural hair.
        </p>
        <div className="hero-cta-row">
          <a className="btn-call" href={TEL_HREF}>
            <PhoneIcon />
            Call {SITE.phoneDisplay}
          </a>
          <div className="hero-hours">
            <strong>{SITE.address1}</strong>
            {SITE.address2}
          </div>
        </div>
      </div>

      <div className="hero-media">
        <div className="hero-frame">
          <div className="ph" aria-hidden="true" style={{ position: "absolute", inset: 0 }} />
          <Image
            src="https://images.unsplash.com/photo-1530021217077-d6060dadeacc?w=900&h=1200&fit=crop&q=80"
            alt="Long box braids styled at Eve African Hair Braiding"
            fill
            priority
            sizes="(max-width: 920px) 90vw, 40vw"
            style={{ objectFit: "cover" }}
            data-parallax
          />
        </div>
        <a className="badge-spin" href={TEL_HREF} aria-label="Call to book an appointment">
          <svg viewBox="0 0 100 100">
            <defs>
              <path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <circle cx="50" cy="50" r="49" fill="#2B1633" />
            <text
              fill="#F8F4FB"
              fontSize="10.5"
              letterSpacing="2.6"
              fontFamily="var(--font-body), sans-serif"
              fontWeight="700"
            >
              <textPath href="#circ">CALL TO BOOK · CALL TO BOOK ·</textPath>
            </text>
          </svg>
          <span className="badge-core">
            <PhoneIcon stroke="#D9A0E8" />
          </span>
        </a>
      </div>
    </header>
  );
}
