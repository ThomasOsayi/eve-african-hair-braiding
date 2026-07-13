const STYLES = [
  "Knotless Braids",
  "Boho Braids",
  "Cornrows",
  "Passion Twists",
  "Box Braids",
  "Men's Braids",
];

export default function Marquee() {
  // Content duplicated once so the translateX(-50%) loop is seamless
  const loop = [...STYLES, ...STYLES];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((s, i) => (
          <span key={i}>{s}</span>
        ))}
      </div>
    </div>
  );
}
