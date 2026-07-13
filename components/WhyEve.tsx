const ITEMS = [
  {
    num: "No. 01",
    title: "Gentle tension, always",
    body: "No tight roots, no headaches, no edges sacrificed. Eve braids for the health of your hairline, so your set looks good today and your hair thanks you later.",
  },
  {
    num: "No. 02",
    title: "Clean, precise parts",
    body: "The foundation of a great set is the grid. Sharp, even parting means your braids fall right, photograph clean, and last longer between styles.",
  },
  {
    num: "No. 03",
    title: "One braider, full attention",
    body: "When you book with Eve, you get Eve. Your appointment is your time, with no rushing and no being passed around a shop.",
  },
];

export default function WhyEve() {
  return (
    <section className="why">
      <p className="eyebrow reveal">Why Eve</p>
      <h2 className="reveal">
        Your hair is the priority. <em>The style is the bonus.</em>
      </h2>
      <div className="why-grid">
        {ITEMS.map((it) => (
          <div className="why-item reveal" key={it.num}>
            <span className="num">{it.num}</span>
            <h3>{it.title}</h3>
            <p>{it.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
