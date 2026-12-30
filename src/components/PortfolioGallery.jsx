import { useEffect, useRef, useState } from "react";
import data from "../data/portfolioData.js";
import { isLive } from "../data/sections.js";
import Section from "./Section.jsx";

export default function PortfolioGallery() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState(null);
  const dialog = useRef(null);
  const items = data.portfolio.items;
  const shown = filter === "All" ? items : items.filter((i) => i.category === filter);
  const step = (n) => setOpen((o) => (o + n + shown.length) % shown.length);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) d.close();
  }, [open]);

  if (!isLive("portfolio")) return null;
  const current = open === null ? null : shown[open];
  return (
    <Section id="portfolio" heading={data.portfolio.heading}>
      <div className="filters">
        {["All", ...new Set(items.map((i) => i.category))].map((c) => (
          <button key={c} type="button" className="btn small" aria-pressed={filter === c} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>
      <div className="grid-photos">
        {shown.map((i, n) => (
          <figure key={i.src}>
            <button type="button" onClick={() => setOpen(n)} aria-label={`Enlarge: ${i.alt}`}>
              <img src={i.src} alt={i.alt} width={i.width} height={i.height} loading="lazy" />
            </button>
            <figcaption>{i.caption}</figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={dialog} className="lightbox" aria-label="Image viewer" onClose={() => setOpen(null)}
              onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
        {current && (
          <>
            <img src={current.src} alt={current.alt} />
            <p>{current.caption}</p>
            <div className="filters">
              <button type="button" className="btn small" onClick={() => step(-1)}>Previous</button>
              <button type="button" className="btn small" onClick={() => setOpen(null)}>Close</button>
              <button type="button" className="btn small" onClick={() => step(1)}>Next</button>
            </div>
          </>
        )}
      </dialog>
    </Section>
  );
}
