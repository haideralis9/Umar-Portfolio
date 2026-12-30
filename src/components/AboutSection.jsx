import { useState } from "react";
import data from "../data/portfolioData.js";
import rich from "./rich.jsx";
import CoverLetterModal from "./CoverLetterModal.jsx";

// Small icon that moves on hover: an arrow for downloads, a page for the letter.
const Icon = ({ letter }) => (
  <svg className={letter ? "btn-icon page" : "btn-icon arrow"} viewBox="0 0 24 24" aria-hidden="true" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={letter ? "M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7" : "M12 4v11M7 11l5 5 5-5M5 20h14"} />
  </svg>
);

export default function AboutSection() {
  const { heading, photo, paragraphs, documents } = data.about;
  const missing = documents.filter((d) => !d.file && !d.letter);
  const letter = documents.find((d) => d.letter)?.letter;
  const [open, setOpen] = useState(false);
  return (
    <>
    <section id="about" className="about" aria-labelledby="about-h">
      <img className="about-photo" src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" />
      <div className="about-copy">
        <h2 id="about-h">{heading}</h2>
        {paragraphs.map((t, i) => <p key={i}>{rich(t)}</p>)}
        <div className="actions">
          {documents.map((d) =>
            d.letter ? (
              <button key={d.label} type="button" className="btn" aria-haspopup="dialog" onClick={() => setOpen(true)}>{d.label}<Icon letter /></button>
            ) : d.file ? (
              <a key={d.label} className="btn" href={d.file}
                 {...(d.file.startsWith("http") ? { target: "_blank", rel: "noreferrer noopener" } : { download: true })}>{d.label}<Icon /></a>
            ) : (
              <button key={d.label} type="button" className="btn" aria-disabled="true" aria-describedby="docs-note">{d.label}<Icon /></button>
            )
          )}
        </div>
        {missing.length > 0 && <p id="docs-note" className="note">CV download coming soon.</p>}
      </div>
    </section>
    {letter && <CoverLetterModal letter={letter} open={open} onClose={() => setOpen(false)} />}
    </>
  );
}
